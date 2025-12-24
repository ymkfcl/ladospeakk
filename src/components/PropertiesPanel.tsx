import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { Upload, Trash2, Copy } from 'lucide-react';

export const PropertiesPanel = () => {
  const { selectedElement, updateElement, removeElement } = useGameStore();
  const [properties, setProperties] = useState<Record<string, any>>({});

  React.useEffect(() => {
    if (selectedElement) {
      setProperties(selectedElement.properties || {});
    }
  }, [selectedElement]);

  const handlePropertyChange = (key: string, value: any) => {
    const newProperties = { ...properties, [key]: value };
    setProperties(newProperties);
    if (selectedElement) {
      updateElement(selectedElement.id, { properties: newProperties });
    }
  };

  if (!selectedElement) {
    return (
      <div className="h-full bg-gray-800 p-4 text-gray-400 text-sm">
        <p>Sélectionnez un élément pour voir ses propriétés</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-800 p-4 overflow-y-auto">
      <div className="space-y-4">
        <div>
          <h3 className="text-white font-bold mb-2">Propriétés</h3>
          <div className="space-y-3">
            <div>
              <label className="text-gray-300 text-sm">Type</label>
              <input
                type="text"
                value={selectedElement.type}
                disabled
                className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm">Texte</label>
              <input
                type="text"
                value={properties.text || ''}
                onChange={(e) => handlePropertyChange('text', e.target.value)}
                className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-gray-300 text-sm">Largeur</label>
                <input
                  type="number"
                  value={selectedElement.size.width}
                  onChange={(e) =>
                    updateElement(selectedElement.id, {
                      size: { ...selectedElement.size, width: parseInt(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
                />
              </div>
              <div>
                <label className="text-gray-300 text-sm">Hauteur</label>
                <input
                  type="number"
                  value={selectedElement.size.height}
                  onChange={(e) =>
                    updateElement(selectedElement.id, {
                      size: { ...selectedElement.size, height: parseInt(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-gray-300 text-sm">X</label>
                <input
                  type="number"
                  value={selectedElement.position.x}
                  onChange={(e) =>
                    updateElement(selectedElement.id, {
                      position: { ...selectedElement.position, x: parseInt(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
                />
              </div>
              <div>
                <label className="text-gray-300 text-sm">Y</label>
                <input
                  type="number"
                  value={selectedElement.position.y}
                  onChange={(e) =>
                    updateElement(selectedElement.id, {
                      position: { ...selectedElement.position, y: parseInt(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
                />
              </div>
              <div>
                <label className="text-gray-300 text-sm">Z</label>
                <input
                  type="number"
                  value={selectedElement.position.z}
                  onChange={(e) =>
                    updateElement(selectedElement.id, {
                      position: { ...selectedElement.position, z: parseInt(e.target.value) }
                    })
                  }
                  className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-300 text-sm">Temps de début (ms)</label>
              <input
                type="number"
                value={selectedElement.startTime || 0}
                onChange={(e) => updateElement(selectedElement.id, { startTime: parseInt(e.target.value) })}
                className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm">Durée (ms)</label>
              <input
                type="number"
                value={selectedElement.duration || 0}
                onChange={(e) => updateElement(selectedElement.id, { duration: parseInt(e.target.value) })}
                className="w-full px-2 py-1 bg-gray-700 text-white rounded text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-gray-700">
          <button
            onClick={() => removeElement(selectedElement.id)}
            className="flex-1 px-2 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700 flex items-center justify-center gap-1"
          >
            <Trash2 size={16} /> Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};
