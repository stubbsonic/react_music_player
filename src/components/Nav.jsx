// src/components/Nav.jsx
import React from "react";
import { FaBars } from "react-icons/fa";

const Nav = ({ libraryStatus, setLibraryStatus }) => {
  return (
    <nav className="w-full bg-gray-800 shadow-md px-6 py-4">
      
      {/* Top Row */}
      <div className="relative flex items-center">
        
        {/* Centered Title */}
        <h1 className="absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold text-white">
          Sean's Music Player
        </h1>

        {/* Hamburger Button */}
        <button
          onClick={() => setLibraryStatus(!libraryStatus)}
          className="ml-auto text-white text-2xl focus:outline-none"
        >
          <FaBars />
        </button>
      </div>

      {/* Description Text */}
      <p className="mt-2 text-center text-gray-300 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
        This project is a <strong>responsive music player</strong> built with React that allows users to play, pause, and navigate 
        through a custom playlist. It features real-time track progress tracking, dynamic song selection, and a 
        component-based architecture demonstrating state management with React hooks.
      </p>
    </nav>
  );
};

export default Nav;