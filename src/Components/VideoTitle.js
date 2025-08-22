import React from 'react';

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute top-0 pt-[18%] px-12 md:px-24 text-white w-screen bg-gradient-to-r from-black via-black/50 to-transparent">
      <h1 className="text-4xl md:text-6xl font-bold">{title}</h1>
      <p className="py-4 text-sm md:text-lg w-[90%] md:w-1/3 leading-relaxed">
        {overview}
      </p>
      <div className="flex space-x-4 mt-4">
        <button className="bg-white text-black font-semibold py-2 md:py-3 px-6 md:px-10 text-lg rounded hover:bg-gray-200 transition">
          ▶️ Play
        </button>
        <button className="bg-gray-600 bg-opacity-70 text-white font-semibold py-2 md:py-3 px-6 md:px-10 text-lg rounded hover:bg-gray-500 transition">
          ℹ️ More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
