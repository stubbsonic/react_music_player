// FileName: PlayerSong.jsx

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause } from "@fortawesome/free-solid-svg-icons";

const PlayerSong = ({ audioRef, isPlaying, setIsPlaying, songInfo }) => {
  const playSongHandler = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const { currentTime, duration, animationPercentage } = songInfo;

  // Format time in mm:ss
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60) || 0;
    const seconds = Math.floor(time % 60) || 0;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-gray-900 text-white w-full max-w-md mx-auto rounded shadow-lg">
      {/* Play / Pause Button */}
      <button
        onClick={playSongHandler}
        className="px-6 py-3 border-2 border-green-500 rounded hover:bg-green-500 transition"
      >
        <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} size="2x" />
      </button>

      {/* Progress Bar */}
      <div className="w-full flex items-center gap-2">
        <p className="text-xs w-8 text-center">{formatTime(currentTime)}</p>
        <div className="relative flex-1 h-2 bg-gray-700 rounded">
          <div
            className="absolute top-0 left-0 h-2 bg-green-500 rounded"
            style={{ width: `${animationPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs w-8 text-center">{formatTime(duration)}</p>
      </div>
    </div>
  );
};

export default PlayerSong;