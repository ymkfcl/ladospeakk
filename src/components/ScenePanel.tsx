import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { gameAPI } from '../utils/api';
import { Plus, Save, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export const ScenePanel = () => {
  const { currentGame, setCurrentScene, currentScene } = useGameStore();
  const [scenes, setScenes] = useState<any[]>([]);
  const [newSceneName, setNewSceneName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentGame?.scenes) {
      setScenes(currentGame.scenes || []);
    }
  }, [currentGame]);

  const handleAddScene = async () => {
    if (!newSceneName.trim() || !currentGame) return;

    setLoading(true);
    try {
      const response = await gameAPI.createGame({
        title: newSceneName,
        userId: 'user123', // Replace with actual user ID
        description: ''
      });

      const newScene = {
        id: response.data._id,
        title: newSceneName,
        description: '',
        elements: [],
        transitions: [],
        duration: 0
      };

      setScenes([...scenes, newScene]);
      setCurrentScene(newScene);
      setNewSceneName('');
      toast.success(`Scène "${newSceneName}" créée`);
    } catch (error) {
      toast.error('Erreur lors de la création de la scène');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteScene = async (sceneId: string) => {
    try {
      await gameAPI.deleteGame(sceneId);
      const updated = scenes.filter((s) => s.id !== sceneId);
      setScenes(updated);
      if (currentScene?.id === sceneId) {
        setCurrentScene(updated[0] || null);
      }
      toast.success('Scène supprimée');
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  return (
    <div className="h-full bg-gray-800 p-4 overflow-y-auto">
      <div className="space-y-4">
        <div>
          <h3 className="text-white font-bold mb-2">Scènes</h3>

          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newSceneName}
              onChange={(e) => setNewSceneName(e.target.value)}
              placeholder="Nom de la nouvelle scène..."
              className="flex-1 px-2 py-1 bg-gray-700 text-white rounded text-sm placeholder-gray-400"
              onKeyPress={(e) => e.key === 'Enter' && handleAddScene()}
            />
            <button
              onClick={handleAddScene}
              disabled={loading || !newSceneName.trim()}
              className="px-2 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 disabled:opacity-50 flex items-center gap-1"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {scenes.map((scene) => (
            <div
              key={scene.id}
              className={`p-2 rounded cursor-pointer transition-colors ${
                currentScene?.id === scene.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <div onClick={() => setCurrentScene(scene)} className="flex-1">
                  <p className="font-semibold text-sm">{scene.title}</p>
                  <p className="text-xs opacity-70">{scene.elements?.length || 0} éléments</p>
                </div>
                <div className="flex gap-1">
                  <button className="p-1 hover:bg-white/20 rounded">
                    <Eye size={14} />
                  </button>
                  <button
                    onClick={() => handleDeleteScene(scene.id)}
                    className="p-1 hover:bg-red-600 rounded"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
