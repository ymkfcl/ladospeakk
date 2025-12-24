import React, { useState } from 'react';
import { Dashboard } from './pages/Dashboard';
import { EditorLayout } from './components/EditorLayout';
import { useGameStore } from './store/gameStore';

function App() {
  const { setCurrentGame } = useGameStore();
  const [currentView, setCurrentView] = useState<'dashboard' | 'editor'>('dashboard');

  const handleSelectGame = (game: any) => {
    setCurrentGame(game);
    setCurrentView('editor');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <div>
      {currentView === 'dashboard' ? (
        <Dashboard onSelectGame={handleSelectGame} />
      ) : (
        <div className="h-screen flex flex-col">
          <div className="bg-gray-900 border-b border-gray-700 p-4 flex items-center justify-between">
            <h1 className="text-white font-bold text-lg">LaddEngine - Éditeur</h1>
            <button
              onClick={handleBackToDashboard}
              className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600"
            >
              ← Retour
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <EditorLayout />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
