import React from 'react';
import { useHabitat } from '../context/HabitatContext.js';

const HabitatConfig = () => {
  const { state, dispatch } = useHabitat();

  const habitatTypes = [
    { 
      id: 'metallic', 
      name: 'Metallic', 
      icon: '🏗️', 
      description: 'Rigid structure launched from Earth',
      features: ['High durability', 'Proven technology', 'Limited volume']
    },
    { 
      id: 'inflatable', 
      name: 'Inflatable', 
      icon: '🎈', 
      description: 'Deployed in space for maximum volume',
      features: ['Large interior space', 'Lightweight', 'Radiation protection']
    },
    { 
      id: 'in-situ', 
      name: 'In-Situ', 
      icon: '🏜️', 
      description: 'Built using local planetary resources',
      features: ['Local materials', 'Scalable', 'Future technology']
    }
  ];

  const destinations = [
    { 
      id: 'moon', 
      name: 'Moon', 
      icon: '🌙',
      description: 'Lunar surface mission',
      constraints: '4.5m diameter, 10m length'
    },
    { 
      id: 'mars', 
      name: 'Mars', 
      icon: '🪐',
      description: 'Martian surface mission', 
      constraints: '5m diameter, 12m length'
    },
    { 
      id: 'deep-space', 
      name: 'Deep Space', 
      icon: '✨',
      description: 'Orbital or transit mission',
      constraints: '6m diameter, 15m length'
    }
  ];

  const handleDimensionChange = (dimension, value) => {
    dispatch({
      type: 'UPDATE_DIMENSIONS',
      payload: { [dimension]: parseFloat(value) }
    });
  };

  return (
    <div className="bg-gray-800/80 backdrop-blur-glass rounded-xl p-6 shadow-2xl border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Habitat Configuration
        </h2>
        <div className="flex items-center space-x-2 text-sm text-cyan-400">
          <span>🚀</span>
          <span>NASA Artemis Standards</span>
        </div>
      </div>
      
      {/* Habitat Type */}
      <div className="mb-8">
        <label className="text-lg font-semibold mb-4 text-white flex items-center">
          <span className="bg-blue-500/20 p-2 rounded-lg mr-3">🏗️</span>
          Habitat Structure Type
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {habitatTypes.map(type => (
            <button
              key={type.id}
              onClick={() => dispatch({ type: 'UPDATE_HABITAT_TYPE', payload: type.id })}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left group hover:scale-105 ${
                state.habitatType === type.id
                  ? 'border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-400/20'
                  : 'border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:bg-gray-700/70'
              }`}
            >
              <div className="flex items-center mb-3">
                <div className="text-3xl mr-3 group-hover:animate-float">{type.icon}</div>
                <div>
                  <div className="font-bold text-white text-lg">{type.name}</div>
                  <div className="text-xs text-gray-400">{type.description}</div>
                </div>
              </div>
              <ul className="text-xs text-gray-300 space-y-1">
                {type.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </div>

      {/* Destination */}
      <div className="mb-8">
        <label className="text-lg font-semibold mb-4 text-white flex items-center">
          <span className="bg-green-500/20 p-2 rounded-lg mr-3">🌍</span>
          Mission Destination
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {destinations.map(dest => (
            <button
              key={dest.id}
              onClick={() => dispatch({ type: 'UPDATE_DESTINATION', payload: dest.id })}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left group hover:scale-105 ${
                state.destination === dest.id
                  ? 'border-green-400 bg-green-400/10 shadow-lg shadow-green-400/20'
                  : 'border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:bg-gray-700/70'
              }`}
            >
              <div className="flex items-center mb-3">
                <div className="text-3xl mr-3 group-hover:animate-float">{dest.icon}</div>
                <div>
                  <div className="font-bold text-white text-lg">{dest.name}</div>
                  <div className="text-xs text-gray-400">{dest.description}</div>
                </div>
              </div>
              <div className="text-xs text-gray-300 bg-gray-600/50 p-2 rounded">
                <strong>Payload Limits:</strong> {dest.constraints}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Crew and Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-700/50 rounded-xl p-4">
          <label className="block text-sm font-semibold mb-3 text-white">
            👨‍🚀 Crew Size: <span className="text-cyan-400 text-lg">{state.crewSize} astronauts</span>
          </label>
          <input
            type="range"
            min="1"
            max="12"
            value={state.crewSize}
            onChange={(e) => dispatch({ type: 'UPDATE_CREW_SIZE', payload: parseInt(e.target.value) })}
            className="w-full mb-2"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>1 (Min)</span>
            <span>6 (Standard)</span>
            <span>12 (Max)</span>
          </div>
        </div>
        
        <div className="bg-gray-700/50 rounded-xl p-4">
          <label className="block text-sm font-semibold mb-3 text-white">
            ⏱️ Mission Duration: <span className="text-cyan-400 text-lg">{state.missionDuration} months</span>
          </label>
          <input
            type="range"
            min="1"
            max="36"
            value={state.missionDuration}
            onChange={(e) => dispatch({ type: 'UPDATE_MISSION_DURATION', payload: parseInt(e.target.value) })}
            className="w-full mb-2"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>1 mo</span>
            <span>6 mo (Std)</span>
            <span>36 mo</span>
          </div>
        </div>
      </div>

      {/* Dimensions */}
      <div className="space-y-6">
        <h3 className="font-semibold text-white text-lg flex items-center">
          <span className="bg-purple-500/20 p-2 rounded-lg mr-3">📐</span>
          Habitat Dimensions
        </h3>
        
        {state.habitatType === 'metallic' || state.habitatType === 'in-situ' ? (
          <>
            <div className="bg-gray-700/50 rounded-xl p-4">
              <label className="block text-sm font-semibold mb-3 text-white">
                📏 Length: <span className="text-purple-400">{state.dimensions.length}m</span>
              </label>
              <input
                type="range"
                min="4"
                max="20"
                step="0.5"
                value={state.dimensions.length}
                onChange={(e) => handleDimensionChange('length', e.target.value)}
                className="w-full mb-2"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>4m</span>
                <span>12m</span>
                <span>20m</span>
              </div>
            </div>
            
            <div className="bg-gray-700/50 rounded-xl p-4">
              <label className="block text-sm font-semibold mb-3 text-white">
                📐 Width: <span className="text-purple-400">{state.dimensions.width}m</span>
              </label>
              <input
                type="range"
                min="3"
                max="8"
                step="0.5"
                value={state.dimensions.width}
                onChange={(e) => handleDimensionChange('width', e.target.value)}
                className="w-full mb-2"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>3m</span>
                <span>5.5m</span>
                <span>8m</span>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-gray-700/50 rounded-xl p-4">
            <label className="block text-sm font-semibold mb-3 text-white">
              ⭕ Diameter: <span className="text-purple-400">{state.dimensions.diameter}m</span>
            </label>
            <input
              type="range"
              min="3"
              max="8"
              step="0.5"
              value={state.dimensions.diameter}
              onChange={(e) => handleDimensionChange('diameter', e.target.value)}
              className="w-full mb-2"
            />
            <div className="flex justify-between text-xs text-gray-400">
              <span>3m</span>
              <span>5.5m</span>
              <span>8m</span>
            </div>
          </div>
        )}

                <div className="bg-gray-700/50 rounded-xl p-4">
                  <label className="block text-sm font-semibold mb-3 text-white">
                    🏗️ Height: <span className="text-purple-400">{state.dimensions.height}m</span>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="6"
                    step="0.1"
                    value={state.dimensions.height}
                    onChange={(e) => handleDimensionChange('height', e.target.value)}
                    className="w-full mb-2"
                  />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>2m</span>
                    <span>4m</span>
                    <span>6m</span>
                  </div>
                </div>
              </div>
            </div>
          );
        };
        
        export default HabitatConfig;