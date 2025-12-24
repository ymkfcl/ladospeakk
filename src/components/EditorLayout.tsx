import React from 'react';
import { CanvasEditor } from './CanvasEditor';
import { PropertiesPanel } from './PropertiesPanel';
import { AssetPanel } from './AssetPanel';
import { Timeline } from './Timeline';
import { ScenePanel } from './ScenePanel';

export const EditorLayout = () => {
  return (
    <div className="h-screen grid grid-cols-12 gap-1 bg-gray-900">
      {/* Left Sidebar - Scenes */}
      <div className="col-span-2 border-r border-gray-700">
        <ScenePanel />
      </div>

      {/* Center - Canvas */}
      <div className="col-span-6 border-r border-gray-700 flex flex-col">
        <div className="flex-1 overflow-hidden">
          <CanvasEditor />
        </div>
        <div className="h-1/3 border-t border-gray-700 overflow-hidden">
          <Timeline />
        </div>
      </div>

      {/* Right Top - Assets */}
      <div className="col-span-2 border-r border-gray-700 border-b">
        <AssetPanel />
      </div>

      {/* Right Bottom - Properties */}
      <div className="col-span-2">
        <PropertiesPanel />
      </div>
    </div>
  );
};
