import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import toast from 'react-hot-toast';

export const CanvasEditor = () => {
  const { currentScene, elements, selectedElement, selectElement } = useGameStore();
  const [zoom, setZoom] = useState(100);

  const handleElementClick = (element: any) => {
    selectElement(element);
  };

  if (!currentScene) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-900 text-white">
        <p>Sélectionnez une scène pour commencer</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-900 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">{currentScene.title}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setZoom(Math.max(50, zoom - 10))}
            className="px-2 py-1 bg-blue-600 text-white rounded"
          >
            -
          </button>
          <span className="text-white">{zoom}%</span>
          <button
            onClick={() => setZoom(Math.min(200, zoom + 10))}
            className="px-2 py-1 bg-blue-600 text-white rounded"
          >
            +
          </button>
        </div>
      </div>

      <div
        className="bg-gray-800 rounded-lg border-2 border-gray-700 relative overflow-auto"
        style={{ height: 'calc(100% - 60px)' }}
      >
        <canvas
          width={1280}
          height={720}
          className="bg-black m-auto block"
          style={{ transform: `scale(${zoom / 100})` }}
        />

        <div className="absolute inset-0 pointer-events-none">
          {elements.map((element) => (
            <div
              key={element.id}
              onClick={() => handleElementClick(element)}
              className={`absolute border-2 cursor-pointer transition-colors ${
                selectedElement?.id === element.id
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-gray-600 hover:border-gray-400'
              }`}
              style={{
                left: `${element.position.x}px`,
                top: `${element.position.y}px`,
                width: `${element.size.width}px`,
                height: `${element.size.height}px`,
                pointerEvents: 'auto'
              }}
            >
              <span className="text-xs text-white p-1">{element.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
