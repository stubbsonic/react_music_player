// FileName: data.js

// FileName: src/data.js
import { v4 as uuidv4 } from "uuid";

const ratSilo = () => {
  return [
    {
      id: uuidv4(),
      name: "Kick 'Em In The Head",
      artist: "Rat Silo",
      cover: "https://stubbsonic.com/coverart/kickeminthehead_cover01.jpg",
      audio: "https://stubbsonic.com/music/Kick_Em_In_The_Head-1644.mp3",
      color: ["#205950", "#2ab3bf"],
      active: true,
    },
    {
      id: uuidv4(),
      name: "Busted",
      artist: "Rat Silo",
      cover: "https://stubbsonic.com/coverart/busted_cover01.jpg",
      audio: "https://stubbsonic.com/music/Busted-1644.mp3",
      color: ["#EF8EA9", "#ab417f"],
      active: false,
    },
    {
      id: uuidv4(),
      name: "When The Cops Start Running",
      artist: "Rat Silo",
      cover: "https://stubbsonic.com/coverart/COPS_cover_01.jpg",
      audio: "https://stubbsonic.com/music/When_The_Cops_Start_Running-1644.mp3",
      color: ["#CD607D", "#c94043"],
      active: false,
    },
    {
      id: uuidv4(),
      name: "KILL GOD NOW",
      artist: "Rat Silo",
      cover: "https://stubbsonic.com/coverart/KGN_cover01.jpg",
      audio: "https://stubbsonic.com/music/Kill_God_Now-1644.mp3",
      color: ["#EF8EA9", "#ab417f"],
      active: false,
    },
    {
      id: uuidv4(),
      name: "I'm A Believer",
      artist: "Rat Silo",
      cover: "https://stubbsonic.com/coverart/IM_A_BELIEVER_COVER.jpg",
      audio: "https://stubbsonic.com/music/Im_A_Believer-1644.mp3",
      color: ["#CD607D", "#c94043"],
      active: false,
    },
     {
      id: uuidv4(),
      name: "Keep Your Mouth Shut",
      artist: "Rat Silo",
      cover: "https://stubbsonic.com/coverart/1933_cover01.jpg",
      audio: "https://stubbsonic.com/music/Keep_Your_Mouth_Shut-1644.mp3",
      color: ["#205950", "#2ab3bf"],
      active: false,
    },
  ];
}

export default ratSilo;