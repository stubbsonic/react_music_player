// src/components/LibrarySong.jsx
import React from "react";

const LibrarySong = ({ song, setCurrentSong, audioRef, isPlaying }) => {
  const songSelectHandler = async () => {
    await setCurrentSong(song);
    if (isPlaying) audioRef.current.play();
  };

  return (
    <div
      onClick={songSelectHandler}
      className={`flex items-center space-x-4 p-2 rounded-md cursor-pointer hover:bg-gray-700 transition-colors ${
        song.active ? "bg-gray-700" : ""
      }`}
    >
      <img className="w-12 h-12 object-cover rounded" src={song.cover} alt={song.name} />
      <div>
        <h3 className="text-white font-semibold">{song.name}</h3>
        <h4 className="text-gray-300 text-sm">{song.artist}</h4>
      </div>
    </div>
  );
};

export default LibrarySong;