// src/components/Player.jsx
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faPlay, 
  faPause, 
  faForward, 
  faBackward, 
  faVolumeUp, 
  faVolumeMute 
} from "@fortawesome/free-solid-svg-icons";

const Player = ({
  audioRef,
  isPlaying,
  setIsPlaying,
  songInfo,
  setSongInfo,
  currentSong,
}) => {
  // State for volume and mute
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  // Sync volume state with the actual audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, audioRef]);

  // Handlers
  const muteHandler = () => setIsMuted(!isMuted);

  const playSongHandler = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const getTime = (time) => {
    return Math.floor(time / 60) + ":" + ("0" + Math.floor(time % 60)).slice(-2);
  };

  const dragHandler = (e) => {
    audioRef.current.currentTime = e.target.value;
    setSongInfo({ ...songInfo, currentTime: e.target.value });
  };

  return (
    <div className="w-full max-w-xl flex flex-col items-center my-4">
      {/* Time Info */}
      <div className="flex justify-between w-full text-gray-300 text-sm mb-2 px-2">
        <span>{getTime(songInfo.currentTime)}</span>
        <span>{getTime(songInfo.duration)}</span>
      </div>

      {/* Main Seek Bar */}
      <input
        type="range"
        min={0}
        max={songInfo.duration || 0}
        value={songInfo.currentTime}
        onChange={dragHandler}
        className="w-full h-1 rounded-lg appearance-none bg-gray-600 accent-green-500 cursor-pointer"
      />

      {/* Playback Controls */}
      <div className="flex justify-center items-center space-x-8 mt-6">
        <FontAwesomeIcon 
          icon={faBackward} 
          size="2x" 
          className="cursor-pointer text-gray-300 hover:text-white transition-colors" 
        />
        <FontAwesomeIcon
          icon={isPlaying ? faPause : faPlay}
          size="2x"
          onClick={playSongHandler}
          className="cursor-pointer text-green-500 hover:text-green-400 transition-colors"
        />
        <FontAwesomeIcon 
          icon={faForward} 
          size="2x" 
          className="cursor-pointer text-gray-300 hover:text-white transition-colors" 
        />
      </div>

      {/* Volume Control Group */}
      <div className="flex items-center space-x-4 mt-8 w-1/2 min-w-[200px]">
        <FontAwesomeIcon
          icon={isMuted || volume === 0 ? faVolumeMute : faVolumeUp}
          onClick={muteHandler}
          className="cursor-pointer text-gray-400 hover:text-white transition-colors w-6"
        />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(e.target.value);
            if (isMuted) setIsMuted(false); 
          }}
          className="w-full h-1 bg-gray-700 rounded-lg appearance-none accent-green-500 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Player;