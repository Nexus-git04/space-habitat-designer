import React, { useState } from 'react';
import { useHabitat } from '../context/HabitatContext.js';

const FunctionalAreas = () => {
  const { state, dispatch } = useHabitat();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const areaCategories = {
    living: { name: 'Living Quarters', icon: '🏠', color: 'from-blue-500 to-cyan-500' },
    operations: { name: 'Operations', icon: '⚙️', color: 'from-purple-500 to-pink-500' },
    support: { name: 'Life Support', icon: '🌱', color: 'from-green-500 to-emerald-500' },
    science: { name: 'Science & Medical', icon: '🔬', color: 'from-red-500 to-orange-500' }
  };

  const functionalAreas = [
    // Living Quarters
    { type: 'sleep', name: 'Sleep Quarters', icon: '🛌', category: 'living', color: 'bg-blue-500', description: 'Crew sleeping areas with privacy', baseSize: '2x2m' },
    { type: 'hygiene', name: 'Hygiene Station', icon: '🚿', category: 'living', color: 'bg-cyan-500', description: 'Personal hygiene and sanitation', baseSize: '2x2m' },
    { type: 'recreation', name: 'Recreation Area', icon: '🎮', category: 'living', color: 'bg-indigo-500', description: 'Leisure and social activities', baseSize: '3x3m' },
    { type: 'foodPrep', name: 'Galley', icon: '🍳', category: 'living', color: 'bg-orange-500', description: 'Food preparation and dining', baseSize: '3x2m' },
    
    // Operations
    { type: 'control', name: 'Control Center', icon: '🎮', category: 'operations', color: 'bg-purple-500', description: 'Mission control and monitoring', baseSize: '3x3m' },
    { type: 'maintenance', name: 'Maintenance Bay', icon: '🛠️', category: 'operations', color: 'bg-gray-600', description: 'Equipment repair and maintenance', baseSize: '3x3m' },
    { type: 'stowage', name: 'Stowage', icon: '📦', category: 'operations', color: 'bg-yellow-600', description: 'Equipment and supply storage', baseSize: '4x3m' },
    
    // Life Support
    { type: 'lifeSupport', name: 'Life Support', icon: '💨', category: 'support', color: 'bg-green-500', description: 'Air and water recycling systems', baseSize: '3x3m' },
    { type: 'wasteManagement', name: 'Waste Management', icon: '🚽', category: 'support', color: 'bg-emerald-600', description: 'Waste processing and recycling', baseSize: '2x2m' },
    { type: 'foodStorage', name: 'Food Storage', icon: '🥫', category: 'support', color: 'bg-lime-500', description: 'Long-term food supplies', baseSize: '3x2m' },
    
    // Science & Medical
    { type: 'medical', name: 'Medical Bay', icon: '🏥', category: 'science', color: 'bg-red-500', description: 'Healthcare and emergency medical', baseSize: '3x3m' },
    { type: 'exercise', name: 'Exercise Area', icon: '💪', category: 'science', color: 'bg-pink-500', description: 'Physical fitness equipment', baseSize: '3x2m' },
    { type: 'lab', name: 'Science Lab', icon: '🔬', category: 'science', color: 'bg-rose-500', description: 'Research and experiments', baseSize: '4x3m' },
    { type: 'greenhouse', name: 'Greenhouse', icon: '🌿', category: 'science', color: 'bg-green-600', description: 'Plant growth and food production', baseSize: '4x4m' }
  ];

  const filteredAreas = selectedCategory === 'all' 
    ? functionalAreas 
    : functionalAreas.filter(area => area.category === selectedCategory);

  const handleAddArea = (areaType) => {
    const areaConfig = functionalAreas.find(a => a.type === areaType);
    if (areaConfig) {
      dispatch({
        type: 'ADD_FUNCTIONAL_AREA',
        payload: {
          type: areaType,
          name: areaConfig.name,
          color: areaConfig.color,
          icon: areaConfig.icon
        }
      });
    }
  };

  const handleRemoveArea = (areaId) => {
    dispatch({ type: 'REMOVE_FUNCTIONAL_AREA', payload: areaId });
  };

  const handleResizeArea = (areaId, axis, change) => {
    const area = state.functionalAreas.find(a => a.id === areaId);
    if (area) {
      const newSize = Math.max(1, area.dimensions[axis] + change);
      dispatch({
        type: 'UPDATE_AREA_SIZE',
        payload: {
          id: areaId,
          dimensions: { [axis]: newSize }
        }
      });
    }
  };

  const getAreaStatus = (area) => {
    const providedArea = area.dimensions.width * area.dimensions.height;
    const requiredArea = area.requiredArea;
    const ratio = providedArea / requiredArea;

    if (ratio >= 1) return { status: 'adequate', color: 'text-green-400' };
    if (ratio >= 0.8) return { status: 'marginal', color: 'text-yellow-400' };
    return { status: 'insufficient', color: 'text-red-400' };
  };

  return (
    <div className="bg-gray-800/80 backdrop-blur-glass rounded-xl p-6 shadow-2xl border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
          Functional Areas
        </h2>
        <div className="text-sm text-emerald-400">
          {state.functionalAreas.length} areas placed
        </div>
      </div>

      {/* Layout Type Selection */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-3 text-white">
          🎯 Layout Configuration
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'linear', name: 'Linear', icon: '📏', desc: 'Traditional corridor layout' },
            { id: 'radial', name: 'Radial', icon: '⭕', desc: 'Circular around central core' },
            { id: 'modular', name: 'Modular', icon: '🧩', desc: 'Flexible pod-based design' }
          ].map(layout => (
            <button
              key={layout.id}
              onClick={() => dispatch({ type: 'UPDATE_LAYOUT_TYPE', payload: layout.id })}
              className={`p-3 rounded-lg border-2 text-center transition-all ${
                state.layoutType === layout.id
                  ? 'border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-400/20'
                  : 'border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:bg-gray-700/70'
              }`}
            >
              <div className="text-2xl mb-1">{layout.icon}</div>
              <div className="font-medium text-white text-sm">{layout.name}</div>
              <div className="text-xs text-gray-400 mt-1">{layout.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Area Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-3 text-white">
          📂 Area Categories
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            🌟 All Areas
          </button>
          {Object.entries(areaCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedCategory === key
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Available Areas Grid */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3 text-white flex items-center">
          <span className="bg-blue-500/20 p-2 rounded-lg mr-3">➕</span>
          Available Functional Areas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
          {filteredAreas.map(area => (
            <button
              key={area.type}
              onClick={() => handleAddArea(area.type)}
              className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-600/70 transition-all duration-200 text-left group hover:scale-105 border border-gray-600 hover:border-gray-500"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-lg ${area.color} flex items-center justify-center text-white text-lg mr-3 group-hover:animate-pulse`}>
                    {area.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{area.name}</div>
                    <div className="text-xs text-gray-400">{area.description}</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">
                  {area.baseSize}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Placed Areas */}
      <div>
        <h3 className="font-semibold mb-3 text-white flex items-center">
          <span className="bg-green-500/20 p-2 rounded-lg mr-3">📍</span>
          Placed Areas ({state.functionalAreas.length})
        </h3>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {state.functionalAreas.map(area => {
            const status = getAreaStatus(area);
            const providedArea = area.dimensions.width * area.dimensions.height;
            
            return (
              <div
                key={area.id}
                className="bg-gray-700/50 rounded-lg p-4 border border-gray-600 hover:border-gray-500 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-lg ${area.color} flex items-center justify-center text-white text-sm mr-3`}>
                      {area.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{area.name}</div>
                      <div className="text-xs text-gray-400">
                        Size: {area.dimensions.width}×{area.dimensions.height}m
                        ({providedArea.toFixed(1)}m²)
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveArea(area.id)}
                    className="text-red-400 hover:text-red-300 text-lg p-1 hover:bg-red-400/10 rounded transition-colors"
                    title="Remove area"
                  >
                    🗑️
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-gray-400">Required: </span>
                    <span className={status.color}>
                      {area.requiredArea.toFixed(1)}m²
                    </span>
                    <span className={`text-xs ml-2 ${status.color}`}>
                      ({status.status})
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-400">Resize:</span>
                    <div className="flex space-x-1">
                      {['width', 'height'].map(axis => (
                        <div key={axis} className="flex items-center space-x-1">
                          <button
                            onClick={() => handleResizeArea(area.id, axis, -0.5)}
                            className="w-6 h-6 bg-gray-600 hover:bg-gray-500 rounded text-xs flex items-center justify-center transition-colors"
                            disabled={area.dimensions[axis] <= 1}
                          >
                            -
                          </button>
                          <span className="text-xs text-white w-6 text-center">
                            {area.dimensions[axis]}
                          </span>
                          <button
                            onClick={() => handleResizeArea(area.id, axis, 0.5)}
                            className="w-6 h-6 bg-gray-600 hover:bg-gray-500 rounded text-xs flex items-center justify-center transition-colors"
                          >
                            +
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      status.status === 'adequate' ? 'bg-green-500' :
                      status.status === 'marginal' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ 
                      width: `${Math.min(100, (providedArea / area.requiredArea) * 100)}%` 
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
          
          {state.functionalAreas.length === 0 && (
            <div className="text-center py-8 text-gray-400 bg-gray-700/30 rounded-lg border-2 border-dashed border-gray-600">
              <div className="text-4xl mb-2">🌌</div>
              <div className="font-medium mb-1">No areas placed yet</div>
              <div className="text-sm">Select areas from above to design your habitat</div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      {state.functionalAreas.length > 0 && (
        <div className="mt-4 p-3 bg-gray-700/50 rounded-lg border border-gray-600">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400">Total Used Space</div>
              <div className="text-white font-semibold">{state.usedArea.toFixed(1)}m²</div>
            </div>
            <div>
              <div className="text-gray-400">Space Efficiency</div>
              <div className="text-white font-semibold">{state.efficiency}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FunctionalAreas;