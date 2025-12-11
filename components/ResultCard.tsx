import React from 'react';
import { Download, Maximize2 } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ResultCardProps {
  image: GeneratedImage;
}

export const ResultCard: React.FC<ResultCardProps> = ({ image }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `mockup-${image.scenario}-${image.createdAt}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="aspect-square w-full relative bg-gray-50">
        <img 
          src={image.url} 
          alt={image.promptUsed} 
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button 
            onClick={handleDownload}
            className="p-3 bg-white rounded-full text-gray-900 hover:scale-110 transition-transform"
            title="Download"
          >
            <Download size={20} />
          </button>
          <a 
            href={image.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full text-gray-900 hover:scale-110 transition-transform"
            title="Full Size"
          >
            <Maximize2 size={20} />
          </a>
        </div>
      </div>
      <div className="p-4">
        <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">
          {image.scenario}
        </div>
        <p className="text-sm text-gray-500 line-clamp-2" title={image.promptUsed}>
          {image.promptUsed || "Standard mockup generation"}
        </p>
      </div>
    </div>
  );
};
