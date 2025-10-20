import React, { useState } from 'react';
import toast from 'react-hot-toast';

import { download } from '../assets';
import { downloadImage } from '../utils';

const Card = ({ _id, name, prompt, photo }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success('Prompt copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy prompt');
    }
  };

  const handleDownload = () => {
    downloadImage(_id, photo);
    toast.success('Image downloaded successfully!');
  };

  return (
    <div className="rounded-xl group relative shadow-card hover:shadow-cardhover card transition-all duration-300">
      <img
        className="w-full h-auto object-cover rounded-xl"
        src={photo}
        alt={prompt}
      />
      <div className="group-hover:flex flex-col max-h-[94.5%] hidden absolute bottom-0 left-0 right-0 bg-[#10131f] bg-opacity-90 backdrop-blur-sm m-2 p-4 rounded-md">
        <p className="text-white text-sm overflow-y-auto prompt mb-2">{prompt}</p>

        <div className="mt-auto space-y-3">
          {/* Copy Prompt Button */}
          <button
            type="button"
            onClick={handleCopyPrompt}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 px-3 rounded-md transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy Prompt
          </button>

          {/* User Info & Download */}
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full object-cover bg-green-700 flex justify-center items-center text-white text-xs font-bold">
                {name[0].toUpperCase()}
              </div>
              <p className="text-white text-sm">{name}</p>
            </div>
            <button 
              type="button" 
              onClick={handleDownload} 
              className="outline-none bg-transparent border-none hover:scale-110 transition-transform duration-200"
              title="Download image"
            >
              <img src={download} alt="download" className="w-6 h-6 object-contain invert" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
