// src/components/Library.jsx
import React from "react";
import LibrarySong from "./LibrarySong";

const Library = ({ songs, setCurrentSong, audioRef, isPlaying, libraryStatus }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-80 bg-gray-800 shadow-lg p-4 overflow-y-auto transform transition-transform duration-500 ${
      libraryStatus ? "translate-x-0" : "-translate-x-full"
    }`}
    >
      <h2 className="text-xl font-semibold mb-4">All Songs</h2>
      <div className="flex flex-col space-y-2">
        {songs.map((song) => (
          <LibrarySong
            key={song.id}
            song={song}
            setCurrentSong={setCurrentSong}
            audioRef={audioRef}
            isPlaying={isPlaying}
          />
        ))}
      </div>
    </div>
  );
};

export default Library;