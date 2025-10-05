import React from 'react';
import { HabitatProvider } from './context/HabitatContext.js';
import HabitatConfig from './components/HabitatConfig.js';
import FunctionalAreas from './components/FunctionalAreas.js';
import Visualization3D from './components/Visualization3D.js';
import FeedbackPanel from './components/FeedbackPanel.js';
import ExportTools from './components/ExportTools.js';
import './index.css';

function App() {
  return (
    <HabitatProvider>
      <div className="min-h-screen bg-gradient-to-br from-space-100 to-space-200 text-white">
        {/* Header */}
        <header className="bg-space-200 border-b border-gray-700 sticky top-0 z-50 backdrop-blur-glass">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-3xl animate-float">🚀</div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    NASA Space Habitat Design Tool
                  </h1>
                  <p className="text-sm text-gray-300">
                    Design and visualize space habitats for Moon, Mars, and deep space missions
                  </p>
                </div>
              </div>
              <div className="hidden md:flex items-center space-x-2 text-sm text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
                <span>🔬</span>
                <span>Artemis Mission Ready</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Left Panel - Configuration */}
            <div className="xl:col-span-1 space-y-6">
              <HabitatConfig />
              <FunctionalAreas />
            </div>

            {/* Center Panel - Visualization & Feedback */}
            <div className="xl:col-span-3 space-y-6">
              <div className="bg-space-200/80 backdrop-blur-glass rounded-xl p-6 shadow-2xl border border-gray-700">
                <Visualization3D />
              </div>
              
              <FeedbackPanel />
              <ExportTools />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-space-200 border-t border-gray-700 mt-12">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="text-2xl">🌌</div>
                <div>
                  <div className="text-sm font-semibold text-cyan-400">NASA Space Habitat Design Tool</div>
                  <div className="text-xs text-gray-400">Built for the Artemis Generation</div>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span>Educational Tool v1.0</span>
                <span>•</span>
                <span>Not an official NASA product</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </HabitatProvider>
  );
}

export default App;