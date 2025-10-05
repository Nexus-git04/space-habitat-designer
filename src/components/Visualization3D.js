import React, { useState, useRef, useEffect } from 'react';
import { useHabitat } from '../context/HabitatContext.js';

const Visualization3D = () => {
  const { state, dispatch } = useHabitat();
  const [view, setView] = useState('top');
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [draggingArea, setDraggingArea] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(1);

  const containerRef = useRef(null);

  const scale = 25 * zoom;
  const width = state.dimensions.width * scale;
  const length = state.dimensions.length * scale;

  const handleMouseDown = (area, e) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggingArea(area);
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = (e) => {
    if (!draggingArea || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - dragOffset.x) / scale;
    const y = (e.clientY - rect.top - dragOffset.y) / scale;

    const maxX = state.dimensions.length - draggingArea.dimensions.width;
    const maxY = state.dimensions.width - draggingArea.dimensions.height;

    const constrainedX = Math.max(0, Math.min(maxX, x));
    const constrainedY = Math.max(0, Math.min(maxY, y));

    dispatch({
      type: 'UPDATE_AREA_POSITION',
      payload: {
        id: draggingArea.id,
        position: { 
          x: Math.round(constrainedX * 2) / 2,
          y: Math.round(constrainedY * 2) / 2,
          level: selectedLevel
        }
      }
    });
  };

  const handleMouseUp = () => {
    setDraggingArea(null);
  };

  useEffect(() => {
    if (draggingArea) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggingArea, dragOffset]);

  const getAreaStatus = (area) => {
    const providedArea = area.dimensions.width * area.dimensions.height;
    const requiredArea = area.requiredArea;
    return providedArea >= requiredArea ? 'adequate' : 'insufficient';
  };

  const renderTopView = () => {
    return (
      <div 
        ref={containerRef}
        className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border-2 border-gray-600 mx-auto cursor-crosshair overflow-hidden"
        style={{ width: length + 60, height: width + 60 }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 nebula-effect opacity-30"></div>
        
        {/* Habitat Outline */}
        <div 
          className="absolute top-8 left-8 border-3 border-cyan-400/80 bg-cyan-400/5 rounded-lg habitat-outline transition-all duration-300"
          style={{ width: length, height: width }}
        >
          {/* Grid */}
          {showGrid && (
            <div 
              className="w-full h-full opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #60a5fa 1px, transparent 1px),
                  linear-gradient(to bottom, #60a5fa 1px, transparent 1px)
                `,
                backgroundSize: `${scale}px ${scale}px`
              }} 
            />
          )}

          {/* Functional Areas */}
          {state.functionalAreas
            .filter(area => area.position.level === selectedLevel)
            .map(area => {
              const status = getAreaStatus(area);
              const isDragging = draggingArea?.id === area.id;
              
              return (
                <div
                  key={area.id}
                  className={`absolute border-2 rounded-lg cursor-move transition-all duration-200 ${
                    isDragging ? 'area-dragging shadow-2xl' : 'hover:shadow-lg hover:scale-105'
                  } ${
                    status === 'adequate' 
                      ? 'border-green-400 shadow-green-400/20' 
                      : 'border-red-400 shadow-red-400/20 constraint-violation'
                  }`}
                  style={{
                    left: area.position.x * scale,
                    top: area.position.y * scale,
                    width: area.dimensions.width * scale,
                    height: area.dimensions.height * scale,
                    backgroundColor: area.color + 'CC',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseDown={(e) => handleMouseDown(area, e)}
                >
                  <div className="absolute inset-0 flex flex-col justify-between p-2 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-lg mr-1">{area.icon}</span>
                        <span className="text-xs font-bold drop-shadow-md">{area.name}</span>
                      </div>
                      {status === 'insufficient' && (
                        <span className="text-xs bg-red-500/80 px-1 rounded">⚠️</span>
                      )}
                    </div>
                    <div className="text-xs opacity-90 drop-shadow-md">
                      {area.dimensions.width}×{area.dimensions.height}m
                    </div>
                  </div>
                </div>
              );
            })}

          {/* Access Paths Visualization */}
          {state.layoutType === 'radial' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="border-2 border-dashed border-yellow-400/50 rounded-full"
                style={{ 
                  width: length * 0.6, 
                  height: width * 0.6 
                }}
              ></div>
            </div>
          )}
        </div>

        {/* Coordinate System */}
        <div className="absolute top-2 left-8 text-xs text-cyan-400 font-mono bg-gray-800/80 px-2 py-1 rounded">
          Width: {state.dimensions.width}m
        </div>
        <div className="absolute bottom-8 left-2 text-xs text-cyan-400 font-mono bg-gray-800/80 px-2 py-1 rounded -rotate-90 origin-left">
          Length: {state.dimensions.length}m
        </div>

        {/* Center Marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/50"></div>
        </div>
      </div>
    );
  };

  const renderSideView = () => {
    return (
      <div className="text-center py-16 text-gray-300">
        <div className="text-6xl mb-4">🛸</div>
        <div className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Side Elevation View
        </div>
        <div className="text-lg mb-4">Multi-level habitat visualization</div>
        <div className="max-w-md mx-auto text-sm text-gray-400 space-y-2">
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
              <span>Living Areas</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span>Support Systems</span>
            </div>
          </div>
          <div className="text-xs">Showing cross-section with {state.dimensions.levels} levels</div>
        </div>
      </div>
    );
  };

  const render3DView = () => {
    return (
      <div className="text-center py-16 text-gray-300">
        <div className="text-6xl mb-4 animate-float">👨‍🚀</div>
        <div className="text-2xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
          3D Interactive Visualization
        </div>
        <div className="text-lg mb-4">Immerse yourself in your habitat design</div>
        <div className="max-w-md mx-auto text-sm text-gray-400 space-y-3">
          <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600">
            <div className="font-semibold text-cyan-400 mb-2">Coming Soon Features:</div>
            <ul className="text-left space-y-1 text-xs">
              <li>• Real-time 3D rendering with Three.js</li>
              <li>• 360° rotation and zoom controls</li>
              <li>• Virtual walk-through mode</li>
              <li>• Equipment and furniture placement</li>
              <li>• Lighting and material simulations</li>
            </ul>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Controls Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Habitat Visualization
          </h2>
          <div className="flex items-center space-x-2 text-sm text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
            <span>📐</span>
            <span>Scale: 1:{scale}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* View Controls */}
          <div className="flex bg-gray-700/50 rounded-lg p-1 border border-gray-600">
            {[
              { id: 'top', name: 'Top', icon: '📏' },
              { id: 'side', name: 'Side', icon: '🏗️' },
              { id: '3d', name: '3D', icon: '👁️' }
            ].map(viewType => (
              <button
                key={viewType.id}
                onClick={() => setView(viewType.id)}
                className={`px-3 py-2 rounded-md transition-all ${
                  view === viewType.id
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-gray-600'
                }`}
              >
                <span className="mr-2">{viewType.icon}</span>
                {viewType.name}
              </button>
            ))}
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center space-x-2 bg-gray-700/50 rounded-lg p-2 border border-gray-600">
            <button
              onClick={() => setZoom(prev => Math.max(0.5, prev - 0.1))}
              className="w-8 h-8 flex items-center justify-center bg-gray-600 hover:bg-gray-500 rounded transition-colors"
            >
              ➖
            </button>
            <span className="text-sm text-white w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(prev => Math.min(2, prev + 0.1))}
              className="w-8 h-8 flex items-center justify-center bg-gray-600 hover:bg-gray-500 rounded transition-colors"
            >
              ➕
            </button>
          </div>

          {/* Grid Toggle */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-3 py-2 rounded-lg transition-all ${
              showGrid 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {showGrid ? '🔲 Grid On' : '◻️ Grid Off'}
          </button>
        </div>
      </div>

      {/* Level Selector */}
      {state.dimensions.levels > 1 && (
        <div className="flex items-center justify-center space-x-3 bg-gray-700/50 rounded-xl p-4 border border-gray-600">
          <span className="text-sm font-semibold text-white">Deck Levels:</span>
          <div className="flex space-x-2">
            {Array.from({ length: state.dimensions.levels }, (_, i) => (
              <button
                key={i}
                onClick={() => setSelectedLevel(i)}
                className={`w-10 h-10 rounded-lg font-bold transition-all ${
                  selectedLevel === i
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg scale-110'
                    : 'bg-gray-600 text-gray-300 hover:bg-gray-500 hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="text-xs text-gray-400 ml-2">
            Level {selectedLevel + 1} of {state.dimensions.levels}
          </div>
        </div>
      )}

      {/* Visualization Area */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 min-h-96 flex items-center justify-center border border-gray-700 shadow-2xl">
        {view === 'top' && renderTopView()}
        {view === 'side' && renderSideView()}
        {view === '3d' && render3DView()}
      </div>

      {/* Quick Stats & Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-4 border border-cyan-500/20">
            <div className="text-2xl font-bold text-cyan-400">{state.designScore}</div>
            <div className="text-sm text-cyan-300">Design Score</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
            <div className="text-2xl font-bold text-emerald-400">
              {state.totalArea?.toFixed(1) || 0}
            </div>
            <div className="text-sm text-emerald-300">Total Area (m²)</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-500/20">
            <div className="text-2xl font-bold text-purple-400">
              {state.efficiency?.toFixed(1) || 0}%
            </div>
            <div className="text-sm text-purple-300">Efficiency</div>
          </div>
          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl p-4 border border-red-500/20">
            <div className="text-2xl font-bold text-red-400">
              {state.violations?.length || 0}
            </div>
            <div className="text-sm text-red-300">Issues</div>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
          <div className="text-sm font-semibold text-white mb-3">Visualization Legend</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded mr-2"></div>
              <span className="text-gray-300">Adequate Space</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-400 rounded mr-2 animate-pulse"></div>
              <span className="text-gray-300">Insufficient Space</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-cyan-400 rounded mr-2"></div>
              <span className="text-gray-300">Habitat Outline</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-400 rounded mr-2"></div>
              <span className="text-gray-300">Center Point</span>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      {view === 'top' && (
        <div className="text-center text-sm text-gray-400 bg-gray-700/30 p-3 rounded-lg border border-gray-600">
          <span className="text-cyan-400">💡 Pro Tip:</span> Click and drag to move functional areas. 
          Red borders indicate areas that don't meet size requirements. 
          Use level selector for multi-deck habitats.
        </div>
      )}
    </div>
  );
};

export default Visualization3D;