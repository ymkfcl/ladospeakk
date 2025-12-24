import React, { useState } from 'react';
import { Plus, Upload, Wand2 } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import toast from 'react-hot-toast';

export const AssetPanel = () => {
  const { currentScene, addElement } = useGameStore();
  const [assets, setAssets] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleAssetUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (!files) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);

        // Simulate upload
        const newAsset = {
          id: Date.now().toString(),
          name: file.name,
          type: file.type.split('/')[0],
          size: file.size,
          url: URL.createObjectURL(file)
        };

        setAssets([...assets, newAsset]);
        toast.success(`${file.name} ajouté`);
      }
    } catch (error) {
      toast.error('Erreur lors du téléchargement');
    } finally {
      setUploading(false);
    }
  };

  const handleAddAssetToScene = (asset: any) => {
    const element = {
      type: asset.type === 'video' ? 'video' : asset.type === 'audio' ? 'audio' : 'image',
      position: { x: 0, y: 0, z: 0 },
      size: { width: 640, height: 360 },
      properties: { src: asset.url, name: asset.name },
      startTime: 0,
      duration: 5000
    };

    addElement(element);
    toast.success(`${asset.name} ajouté à la scène`);
  };

  return (
    <div className="h-full bg-gray-800 p-4 overflow-y-auto">
      <div className="space-y-4">
        <div>
          <h3 className="text-white font-bold mb-2">Assets</h3>
          <label className="flex items-center justify-center w-full px-4 py-3 bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-700">
            <Upload size={20} />
            <span className="ml-2">Importer</span>
            <input
              type="file"
              multiple
              accept="video/*,audio/*,image/*"
              onChange={handleAssetUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        <div>
          <h4 className="text-gray-300 text-sm font-semibold mb-2">Assets importés ({assets.length})</h4>
          <div className="space-y-2">
            {assets.map((asset) => (
              <div
                key={asset.id}
                className="bg-gray-700 p-2 rounded text-sm text-gray-200 flex items-center justify-between"
              >
                <span className="truncate">{asset.name}</span>
                <button
                  onClick={() => handleAddAssetToScene(asset)}
                  className="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
                >
                  <Plus size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4">
          <button className="w-full px-4 py-2 bg-purple-600 text-white rounded flex items-center justify-center gap-2 hover:bg-purple-700">
            <Wand2 size={20} />
            Générer avec IA
          </button>
        </div>
      </div>
    </div>
  );
};
