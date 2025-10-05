import React, { createContext, useContext, useReducer, useEffect } from 'react';

const HabitatContext = createContext();

const initialState = {
  habitatType: 'metallic',
  destination: 'moon',
  crewSize: 4,
  missionDuration: 6,
  dimensions: {
    length: 10,
    width: 4,
    height: 3.5,
    diameter: 4,
    levels: 1
  },
  functionalAreas: [],
  layoutType: 'linear',
  constraints: {
    maxPayloadDiameter: 4.5,
    maxPayloadLength: 10,
    maxMass: 15000
  },
  objects: [],
  designScore: 100,
  violations: [],
  totalArea: 40,
  totalVolume: 140,
  usedArea: 0,
  efficiency: 0,
  badges: []
};

const AREA_REQUIREMENTS = {
  sleep: { base: 2.5, perCrew: 2.5, min: 6 },
  foodPrep: { base: 4, perCrew: 0.8, min: 6 },
  hygiene: { base: 3, perCrew: 1.2, min: 6 },
  recreation: { base: 6, perCrew: 1.5, min: 8 },
  exercise: { base: 4, perCrew: 1, min: 6 },
  medical: { base: 5, perCrew: 0.5, min: 6 },
  lifeSupport: { base: 6, perCrew: 0.3, min: 8 },
  wasteManagement: { base: 3, perCrew: 0.4, min: 4 },
  foodStorage: { base: 2, perCrew: 0.3, durationMultiplier: 0.5, min: 4 },
  stowage: { base: 4, perCrew: 0.8, durationMultiplier: 0.3, min: 6 },
  maintenance: { base: 4, perCrew: 0.4, min: 5 }
};

const ZONING_RULES = {
  sleep: { avoid: ['exercise', 'maintenance', 'lifeSupport'], minDistance: 3 },
  foodPrep: { avoid: ['hygiene', 'wasteManagement'], minDistance: 2 },
  medical: { prefer: ['sleep'], avoid: [], minDistance: 0 }
};

function habitatReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_HABITAT_TYPE':
      const newDimensions = getDefaultDimensions(action.payload);
      return {
        ...state,
        habitatType: action.payload,
        dimensions: { ...state.dimensions, ...newDimensions },
        functionalAreas: state.functionalAreas.map(area => ({
          ...area,
          requiredArea: calculateRequiredArea(area.type, state.crewSize, state.missionDuration)
        }))
      };
    
    case 'UPDATE_DESTINATION':
      return {
        ...state,
        destination: action.payload,
        constraints: getDestinationConstraints(action.payload)
      };
    
    case 'UPDATE_CREW_SIZE':
      return {
        ...state,
        crewSize: action.payload,
        functionalAreas: state.functionalAreas.map(area => ({
          ...area,
          requiredArea: calculateRequiredArea(area.type, action.payload, state.missionDuration)
        }))
      };
    
    case 'UPDATE_MISSION_DURATION':
      return {
        ...state,
        missionDuration: action.payload,
        functionalAreas: state.functionalAreas.map(area => ({
          ...area,
          requiredArea: calculateRequiredArea(area.type, state.crewSize, action.payload)
        }))
      };
    
    case 'UPDATE_DIMENSIONS':
      return {
        ...state,
        dimensions: { ...state.dimensions, ...action.payload }
      };
    
    case 'ADD_FUNCTIONAL_AREA':
      const areaType = action.payload.type;
      const areaConfig = action.payload;
      const newArea = {
        id: `area-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: areaType,
        name: areaConfig.name,
        position: { x: 1, y: 1, level: 0 },
        dimensions: { width: 2, height: 2 },
        requiredArea: calculateRequiredArea(areaType, state.crewSize, state.missionDuration),
        color: areaConfig.color,
        icon: areaConfig.icon
      };
      return {
        ...state,
        functionalAreas: [...state.functionalAreas, newArea]
      };
    
    case 'UPDATE_AREA_POSITION':
      return {
        ...state,
        functionalAreas: state.functionalAreas.map(area =>
          area.id === action.payload.id
            ? { ...area, position: { ...area.position, ...action.payload.position } }
            : area
        )
      };
    
    case 'UPDATE_AREA_SIZE':
      return {
        ...state,
        functionalAreas: state.functionalAreas.map(area =>
          area.id === action.payload.id
            ? { ...area, dimensions: { ...area.dimensions, ...action.payload.dimensions } }
            : area
        )
      };
    
    case 'UPDATE_LAYOUT_TYPE':
      return {
        ...state,
        layoutType: action.payload
      };
    
    case 'REMOVE_FUNCTIONAL_AREA':
      return {
        ...state,
        functionalAreas: state.functionalAreas.filter(area => area.id !== action.payload)
      };
    
    case 'ADD_OBJECT':
      return {
        ...state,
        objects: [...state.objects, action.payload]
      };
    
    case 'CALCULATE_METRICS':
      return {
        ...state,
        ...action.payload
      };
    
    case 'RESET_DESIGN':
      return {
        ...initialState,
        habitatType: state.habitatType,
        destination: state.destination
      };
    
    default:
      return state;
  }
}

function getDefaultDimensions(type) {
  const defaults = {
    metallic: { length: 10, width: 4, height: 3.5, diameter: 4 },
    inflatable: { length: 8, width: 6, height: 3.5, diameter: 6 },
    'in-situ': { length: 12, width: 5, height: 3.5, diameter: 5 }
  };
  return defaults[type] || defaults.metallic;
}

function getDestinationConstraints(destination) {
  const constraints = {
    moon: { maxPayloadDiameter: 4.5, maxPayloadLength: 10, maxMass: 15000 },
    mars: { maxPayloadDiameter: 5, maxPayloadLength: 12, maxMass: 20000 },
    'deep-space': { maxPayloadDiameter: 6, maxPayloadLength: 15, maxMass: 25000 }
  };
  return constraints[destination] || constraints.moon;
}

function calculateRequiredArea(type, crewSize, missionDuration) {
  const requirements = AREA_REQUIREMENTS[type];
  if (!requirements) return 4;

  let area = requirements.base + (requirements.perCrew * crewSize);
  if (requirements.durationMultiplier) {
    area += requirements.durationMultiplier * missionDuration;
  }
  
  return Math.max(requirements.min, area);
}

function calculateAllMetrics(state) {
  const totalArea = state.dimensions.width * state.dimensions.length * state.dimensions.levels;
  const totalVolume = totalArea * state.dimensions.height;
  
  const usedArea = state.functionalAreas.reduce((sum, area) => 
    sum + (area.dimensions.width * area.dimensions.height), 0
  );
  
  const efficiency = totalArea > 0 ? (usedArea / totalArea) * 100 : 0;
  
  const violations = checkConstraints(state);
  const { score, badges } = calculateDesignScore(state, violations, efficiency);
  
  return {
    totalArea,
    totalVolume,
    usedArea,
    efficiency: Math.round(efficiency * 10) / 10,
    designScore: score,
    violations,
    badges
  };
}

function checkConstraints(state) {
  const violations = [];
  const { dimensions, constraints, functionalAreas, crewSize } = state;
  
  // Check payload constraints
  if (dimensions.diameter > constraints.maxPayloadDiameter) {
    violations.push({
      type: 'payload',
      message: `Diameter (${dimensions.diameter}m) exceeds payload fairing limit (${constraints.maxPayloadDiameter}m)`,
      severity: 'high'
    });
  }
  
  if (dimensions.length > constraints.maxPayloadLength) {
    violations.push({
      type: 'payload',
      message: `Length (${dimensions.length}m) exceeds payload fairing limit (${constraints.maxPayloadLength}m)`,
      severity: 'high'
    });
  }
  
  // Check area requirements
  functionalAreas.forEach(area => {
    const providedArea = area.dimensions.width * area.dimensions.height;
    if (providedArea < area.requiredArea) {
      violations.push({
        type: 'area',
        message: `${area.name} too small (${providedArea.toFixed(1)}m² < ${area.requiredArea.toFixed(1)}m² required)`,
        severity: 'medium',
        areaId: area.id
      });
    }
  });
  
  // Check total area for crew
  const minCrewArea = crewSize * 12;
  const totalArea = dimensions.width * dimensions.length * dimensions.levels;
  if (totalArea < minCrewArea) {
    violations.push({
      type: 'crew',
      message: `Total habitat area too small for ${crewSize} crew (${totalArea.toFixed(1)}m² < ${minCrewArea}m² recommended)`,
      severity: 'medium'
    });
  }
  
  // Check zoning rules
  functionalAreas.forEach(area => {
    const rules = ZONING_RULES[area.type];
    if (rules) {
      functionalAreas.forEach(otherArea => {
        if (rules.avoid.includes(otherArea.type)) {
          const distance = Math.sqrt(
            Math.pow(area.position.x - otherArea.position.x, 2) +
            Math.pow(area.position.y - otherArea.position.y, 2)
          );
          if (distance < rules.minDistance && area.position.level === otherArea.position.level) {
            violations.push({
              type: 'zoning',
              message: `${area.name} too close to ${otherArea.name} (${distance.toFixed(1)}m < ${rules.minDistance}m recommended)`,
              severity: 'low'
            });
          }
        }
      });
    }
  });
  
  return violations;
}

function calculateDesignScore(state, violations, efficiency) {
  let score = 100;
  const badges = [];
  
  // Deduct for violations
  violations.forEach(violation => {
    if (violation.severity === 'high') score -= 15;
    else if (violation.severity === 'medium') score -= 8;
    else if (violation.severity === 'low') score -= 3;
  });
  
  // Reward efficiency
  if (efficiency > 85) {
    score += 10;
    badges.push({ id: 'efficient', name: 'Space Efficient', icon: '📐', color: 'bg-green-500' });
  } else if (efficiency < 50) {
    score -= 10;
  }
  
  // Mission-specific badges
  if (state.destination === 'mars' && score >= 75) {
    badges.push({ id: 'mars-ready', name: 'Mars Ready', icon: '🚀', color: 'bg-red-500' });
  }
  
  if (state.missionDuration >= 24) {
    badges.push({ id: 'long-duration', name: 'Long Duration', icon: '⏱️', color: 'bg-purple-500' });
  }
  
  if (state.crewSize >= 6) {
    badges.push({ id: 'large-crew', name: 'Large Crew', icon: '👥', color: 'bg-indigo-500' });
  }
  
  // Excellence badges
  if (score >= 90) {
    badges.push({ id: 'excellent', name: 'Excellent Design', icon: '🏆', color: 'bg-yellow-500' });
  } else if (score >= 75) {
    badges.push({ id: 'good', name: 'Good Design', icon: '⭐', color: 'bg-blue-500' });
  }
  
  // Constraint compliance
  if (violations.length === 0) {
    badges.push({ id: 'constraints-met', name: 'All Constraints Met', icon: '✅', color: 'bg-emerald-500' });
  }
  
  return {
    score: Math.max(0, Math.min(100, Math.round(score))),
    badges
  };
}

export function HabitatProvider({ children }) {
  const [state, dispatch] = useReducer(habitatReducer, initialState);
  
  useEffect(() => {
    const metrics = calculateAllMetrics(state);
    dispatch({ type: 'CALCULATE_METRICS', payload: metrics });
  }, [
    state.habitatType,
    state.destination,
    state.crewSize,
    state.missionDuration,
    state.dimensions,
    state.functionalAreas,
    state.layoutType
  ]);

  return (
    <HabitatContext.Provider value={{ state, dispatch }}>
      {children}
    </HabitatContext.Provider>
  );
}

export function useHabitat() {
  const context = useContext(HabitatContext);
  if (!context) {
    throw new Error('useHabitat must be used within a HabitatProvider');
  }
  return context;
}