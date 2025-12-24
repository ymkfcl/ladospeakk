import React, { useState } from 'react';
import { Plus, Play, Download } from 'lucide-react';
import { gameAPI } from '../utils/api';
import { useGameStore } from '../store/gameStore';
import toast from 'react-hot-toast';

export const Dashboard = ({ onSelectGame }: { onSelectGame: (game: any) => void }) => {
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [newGameName, setNewGameName] = useState('');

  React.useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    setLoading(true);
    try {
      const response = await gameAPI.getGames('user123');
      setGames(response.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des jeux');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGame = async () => {
    if (!newGameName.trim()) return;

    try {
      const response = await gameAPI.createGame({
        title: newGameName,
        description: '',
        userId: 'user123'
      });

      setGames([...games, response.data]);
      setNewGameName('');
      toast.success(`Jeu "${newGameName}" créé`);
    } catch (error) {
      toast.error('Erreur lors de la création du jeu');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-2">🎮 LaddEngine</h1>
          <p className="text-gray-400 text-lg">Créez des jeux sans programmation avec l'IA</p>
        </div>

        {/* Create New Game */}
        <div className="mb-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-bold text-white mb-4">Nouveau Jeu</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={newGameName}
              onChange={(e) => setNewGameName(e.target.value)}
              placeholder="Nom du jeu..."
              className="flex-1 px-4 py-2 bg-gray-700 text-white rounded border border-gray-600 placeholder-gray-400"
              onKeyPress={(e) => e.key === 'Enter' && handleCreateGame()}
            />
            <button
              onClick={handleCreateGame}
              disabled={!newGameName.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
            >
              <Plus size={20} /> Créer
            </button>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game._id}
              className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-blue-500 transition-colors"
            >
              <div className="aspect-video bg-gray-700 flex items-center justify-center">
                {game.thumbnail ? (
                  <img src={game.thumbnail} alt={game.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-gray-400">Pas de miniature</div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-white mb-2">{game.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{game.description}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => onSelectGame(game)}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center justify-center gap-2"
                  >
                    <Play size={16} /> Éditer
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {games.length === 0 && !loading && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-lg">Aucun jeu créé. Commencez par créer votre premier jeu!</p>
          </div>
        )}
      </div>
    </div>
  );
};
