// src/components/Song.jsx
import React from "react";

const Song = ({ currentSong }) => {
  return (
    <div className="flex flex-col items-center my-8">
      <img
        className="w-64 h-64 rounded-lg shadow-lg object-cover mb-4"
        src={currentSong.cover}
        alt={currentSong.name}
      />
      <h2 className="text-3xl font-bold">{currentSong.name}</h2>
      <h3 className="text-gray-300 text-xl">{currentSong.artist}</h3>
    </div>
  );
};

export default Song;