import React from 'react';
import { useHabitat } from '../context/HabitatContext.js';

const FeedbackPanel = () => {
  const { state } = useHabitat();

  const getScoreColor = (score) => {
    if (score >= 90) return 'from-emerald-400 to-green-500';
    if (score >= 80) return 'from-cyan-400 to-blue-500';
    if (score >= 70) return 'from-yellow-400 to-orange-500';
    if (score >= 60) return 'from-orange-400 to-red-500';
    return 'from-red-400 to-pink-500';
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return { label: 'Excellent', icon: '🏆', color: 'text-emerald-400' };
    if (score >= 80) return { label: 'Very Good', icon: '⭐', color: 'text-cyan-400' };
    if (score >= 70) return { label: 'Good', icon: '👍', color: 'text-yellow-400' };
    if (score >= 60) return { label: 'Fair', icon: '⚠️', color: 'text-orange-400' };
    return { label: 'Needs Work', icon: '🚧', color: 'text-red-400' };
  };

  const getViolationIcon = (severity) => {
    switch (severity) {
      case 'high': return { icon: '🔴', color: 'text-red-400' };
      case 'medium': return { icon: '🟡', color: 'text-yellow-400' };
      case 'low': return { icon: '🔵', color: 'text-blue-400' };
      default: return { icon: '⚪', color: 'text-gray-400' };
    }
  };

  const calculateCrewComfort = () => {
    const areaPerCrew = state.totalArea / state.crewSize;
    if (areaPerCrew >= 20) return { level: 'Excellent', color: 'text-emerald-400', description: 'Spacious living conditions' };
    if (areaPerCrew >= 15) return { level: 'Good', color: 'text-cyan-400', description: 'Comfortable for long duration' };
    if (areaPerCrew >= 12) return { level: 'Adequate', color: 'text-yellow-400', description: 'Minimum NASA standards' };
    if (areaPerCrew >= 8) return { level: 'Tight', color: 'text-orange-400', description: 'Short mission acceptable' };
    return { level: 'Cramped', color: 'text-red-400', description: 'Below recommended minimum' };
  };

  const getMissionReadiness = () => {
    if (state.designScore >= 85 && state.violations.length === 0) {
      return { status: 'Mission Ready', color: 'text-emerald-400', icon: '✅' };
    }
    if (state.designScore >= 70) {
      return { status: 'Nearly Ready', color: 'text-cyan-400', icon: '🟡' };
    }
    return { status: 'Needs Review', color: 'text-red-400', icon: '❌' };
  };

  const crewComfort = calculateCrewComfort();
  const missionReadiness = getMissionReadiness();
  const scoreInfo = getScoreLabel(state.designScore);

  return (
    <div className="space-y-6">
      {/* Design Score & Badges */}
      <div className="bg-gray-800/80 backdrop-blur-glass rounded-xl p-6 shadow-2xl border border-gray-700">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
          {/* Design Score */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Design Analysis
              </h2>
              <div className={`text-lg font-semibold ${scoreInfo.color} flex items-center`}>
                <span className="mr-2">{scoreInfo.icon}</span>
                {scoreInfo.label}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-gray-700 to-gray-600 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-white text-lg font-semibold">Overall Design Score</div>
                  <div className="text-gray-400 text-sm">Based on NASA habitat standards</div>
                </div>
                <div className={`text-4xl font-bold bg-gradient-to-r ${getScoreColor(state.designScore)} bg-clip-text text-transparent`}>
                  {state.designScore}/100
                </div>
              </div>
              
              <div className="w-full bg-gray-600 rounded-full h-4 mb-2">
                <div 
                  className={`h-4 rounded-full bg-gradient-to-r ${getScoreColor(state.designScore)} transition-all duration-1000 ease-out`}
                  style={{ width: `${state.designScore}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between text-xs text-gray-400">
                <span>0 - Needs Work</span>
                <span>50 - Fair</span>
                <span>75 - Good</span>
                <span>90 - Excellent</span>
              </div>
            </div>
          </div>

          {/* Mission Readiness */}
          <div className="bg-gradient-to-br from-gray-700 to-gray-600 rounded-xl p-6 border border-gray-600 min-w-64">
            <div className="text-center">
              <div className="text-3xl mb-2">{missionReadiness.icon}</div>
              <div className={`text-xl font-bold mb-2 ${missionReadiness.color}`}>
                {missionReadiness.status}
              </div>
              <div className="text-sm text-gray-400">
                {state.destination.toUpperCase()} MISSION
              </div>
              <div className="text-xs text-gray-500 mt-2">
                {state.crewSize} crew • {state.missionDuration} months
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="mb-6">
          <h3 className="font-semibold text-white mb-4 flex items-center">
            <span className="bg-yellow-500/20 p-2 rounded-lg mr-3">🏅</span>
            Design Achievements
          </h3>
          <div className="flex flex-wrap gap-3">
            {state.badges.map((badge, index) => (
              <div
                key={badge.id}
                className={`flex items-center px-4 py-3 rounded-xl text-white font-semibold stellar-badge transition-all duration-300 hover:scale-105 ${badge.color}`}
              >
                <span className="text-lg mr-2">{badge.icon}</span>
                <span className="text-sm">{badge.name}</span>
              </div>
            ))}
            {state.badges.length === 0 && (
              <div className="text-center text-gray-400 py-4 w-full">
                Complete your design to earn achievements and badges!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl p-4 border border-blue-500/20">
          <div className="text-2xl font-bold text-blue-400">
            {(state.totalArea / state.crewSize).toFixed(1)}
          </div>
          <div className="text-sm text-blue-300">m² per Crew</div>
          <div className={`text-xs mt-1 ${crewComfort.color}`}>
            {crewComfort.level}
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-xl p-4 border border-green-500/20">
          <div className="text-2xl font-bold text-green-400">
            {state.totalVolume?.toFixed(0) || 0}
          </div>
          <div className="text-sm text-green-300">Total Volume (m³)</div>
          <div className="text-xs text-gray-400 mt-1">
            {state.dimensions.levels} level{state.dimensions.levels > 1 ? 's' : ''}
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-xl p-4 border border-purple-500/20">
          <div className="text-2xl font-bold text-purple-400">
            {state.functionalAreas.length}
          </div>
          <div className="text-sm text-purple-300">Functional Areas</div>
          <div className="text-xs text-gray-400 mt-1">
            {state.usedArea.toFixed(1)}m² used
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 rounded-xl p-4 border border-cyan-500/20">
          <div className="text-2xl font-bold text-cyan-400">
            {state.efficiency}%
          </div>
          <div className="text-sm text-cyan-300">Space Efficiency</div>
          <div className="text-xs text-gray-400 mt-1">
            of {state.totalArea.toFixed(1)}m² total
          </div>
        </div>
      </div>

      {/* Design Feedback */}
      <div className="bg-gray-800/80 backdrop-blur-glass rounded-xl p-6 shadow-2xl border border-gray-700">
        <h3 className="font-semibold text-white mb-4 flex items-center">
          <span className="bg-red-500/20 p-2 rounded-lg mr-3">📋</span>
          Design Feedback & Constraints
        </h3>
        
        {state.violations.length === 0 ? (
          <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 rounded-xl p-6 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <div className="text-xl font-bold text-emerald-400 mb-2">All Constraints Satisfied!</div>
            <div className="text-emerald-300">
              Your habitat design meets NASA guidelines for {state.destination} missions
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {state.violations.map((violation, index) => {
              const violationIcon = getViolationIcon(violation.severity);
              return (
                <div
                  key={index}
                  className={`flex items-start p-4 rounded-xl border transition-all duration-300 hover:scale-102 ${
                    violation.severity === 'high' 
                      ? 'bg-red-500/10 border-red-500/30' 
                      : violation.severity === 'medium'
                      ? 'bg-yellow-500/10 border-yellow-500/30'
                      : 'bg-blue-500/10 border-blue-500/30'
                  }`}
                >
                  <span className={`text-xl mr-3 mt-1 ${violationIcon.color}`}>
                    {violationIcon.icon}
                  </span>
                  <div className="flex-1">
                    <div className="text-white font-medium">{violation.message}</div>
                    <div className={`text-xs mt-1 ${
                      violation.severity === 'high' ? 'text-red-300' :
                      violation.severity === 'medium' ? 'text-yellow-300' : 'text-blue-300'
                    }`}>
                      {violation.severity === 'high' ? 'Critical - Must be addressed' :
                       violation.severity === 'medium' ? 'Important - Recommended fix' :
                       'Suggestion - Consider improvement'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Zoning Recommendations */}
      <div className="bg-gray-800/80 backdrop-blur-glass rounded-xl p-6 shadow-2xl border border-gray-700">
        <h3 className="font-semibold text-white mb-4 flex items-center">
          <span className="bg-green-500/20 p-2 rounded-lg mr-3">📚</span>
          NASA Best Practices
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
            <h4 className="font-semibold text-green-400 mb-3 flex items-center">
              <span className="text-lg mr-2">✅</span>
              Recommended Zoning
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center text-gray-300">
                <span className="text-green-400 mr-2">✓</span>
                Sleep areas away from noisy equipment
              </li>
              <li className="flex items-center text-gray-300">
                <span className="text-green-400 mr-2">✓</span>
                Medical bay easily accessible from all areas
              </li>
              <li className="flex items-center text-gray-300">
                <span className="text-green-400 mr-2">✓</span>
                Food prep separate from hygiene facilities
              </li>
              <li className="flex items-center text-gray-300">
                <span className="text-green-400 mr-2">✓</span>
                Exercise area with good ventilation
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
            <h4 className="font-semibold text-cyan-400 mb-3 flex items-center">
              <span className="text-lg mr-2">💡</span>
              Design Tips
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center text-gray-300">
                <span className="text-cyan-400 mr-2">•</span>
                Allow 20m² per crew for long missions
              </li>
              <li className="flex items-center text-gray-300">
                <span className="text-cyan-400 mr-2">•</span>
                Include 15-20% space for future expansion
              </li>
              <li className="flex items-center text-gray-300">
                <span className="text-cyan-400 mr-2">•</span>
                Consider radiation shielding requirements
              </li>
              <li className="flex items-center text-gray-300">
                <span className="text-cyan-400 mr-2">•</span>
                Plan for emergency egress routes
              </li>
            </ul>
          </div>
        </div>

        {/* Crew Comfort Analysis */}
        <div className="mt-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-4 border border-blue-500/20">
          <h4 className="font-semibold text-white mb-2 flex items-center">
            <span className="text-lg mr-2">👨‍🚀</span>
            Crew Comfort Analysis
          </h4>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-lg font-bold ${crewComfort.color}`}>
                {crewComfort.level}
              </div>
              <div className="text-sm text-gray-400">{crewComfort.description}</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">
                {(state.totalArea / state.crewSize).toFixed(1)}m²
              </div>
              <div className="text-xs text-gray-400">per crew member</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPanel;