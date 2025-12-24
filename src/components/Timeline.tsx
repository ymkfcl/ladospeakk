import React, { useState, useRef } from 'react';
import { useGameStore } from '../store/gameStore';
import { Play, Pause, Volume2, SkipBack, SkipForward } from 'lucide-react';

export const Timeline = () => {
  const { currentScene, elements } = useGameStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10000); // 10 seconds default
  const canvasRef = useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (!currentScene) return;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(0, 0, width, height);

    // Draw time markers
    ctx.strokeStyle = '#4b5563';
    ctx.fillStyle = '#9ca3af';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';

    for (let i = 0; i <= duration; i += 1000) {
      const x = (i / duration) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 10);
      ctx.stroke();

      if (i % 2000 === 0) {
        ctx.fillText(`${i / 1000}s`, x, 20);
      }
    }

    // Draw elements
    elements.forEach((element, index) => {
      const startX = (element.startTime / duration) * width;
      const endX = ((element.startTime + element.duration) / duration) * width;

      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(startX, 30 + index * 40, endX - startX, 30);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(element.type, startX + 5, 50 + index * 40);
    });

    // Draw playhead
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    const playheadX = (currentTime / duration) * width;
    ctx.beginPath();
    ctx.moveTo(playheadX, 0);
    ctx.lineTo(playheadX, height);
    ctx.stroke();
  }, [currentScene, elements, currentTime, duration]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newTime = (x / canvas.width) * duration;
    setCurrentTime(Math.max(0, Math.min(newTime, duration)));
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  React.useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= duration) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 16;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  return (
    <div className="h-full bg-gray-900 p-4 flex flex-col">
      <div className="mb-4">
        <h3 className="text-white font-bold mb-2">Timeline</h3>
        <canvas
          ref={canvasRef}
          width={600}
          height={150}
          onClick={handleCanvasClick}
          className="w-full border border-gray-700 rounded cursor-pointer bg-gray-800"
        />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={togglePlayPause}
          className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleTimeChange}
          className="flex-1"
        />

        <span className="text-white text-sm">
          {(currentTime / 1000).toFixed(1)}s / {(duration / 1000).toFixed(1)}s
        </span>
      </div>

      <div className="flex-1 bg-gray-800 rounded p-2 overflow-y-auto text-xs text-gray-400">
        <p className="mb-2 font-semibold text-white">Éléments ({elements.length})</p>
        {elements.map((element, idx) => (
          <div key={idx} className="mb-1 p-1 bg-gray-700 rounded">
            {element.type} - {(element.startTime / 1000).toFixed(1)}s → {((element.startTime + element.duration) / 1000).toFixed(1)}s
          </div>
        ))}
      </div>
    </div>
  );
};
