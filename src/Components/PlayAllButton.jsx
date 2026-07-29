import { useContext } from "react";
import { FaPlay } from "react-icons/fa";
import { addAlbumContext } from "../SongContext";

const PlayAllButton = ({ tracks }) => {
  const { setSongIndex, setIsPlaying } = useContext(addAlbumContext);

  const handlePlayAll = () => {
    if (!tracks || tracks.length === 0) return;
    setSongIndex(0);    // always start from track 0
    setIsPlaying(true); // trigger playback
  };

  return (
    <button
      onClick={handlePlayAll}
      className="group relative px-6 py-3 bg-gradient-to-br from-green-500 to-emerald-700 text-white font-bold rounded-full shadow-lg hover:shadow-emerald-500/50 transition-all duration-500 ease-in-out hover:scale-105 animate-pulse"
    >
      <span className="absolute -inset-1 bg-gradient-to-r from-green-400 via-green-500 to-emerald-500 rounded-full blur opacity-75 group-hover:opacity-100 group-hover:blur-md transition-all duration-700 z-[-1]"></span>
      <div className="flex items-center gap-2">
        <FaPlay className="animate-bounce-slow" />
        Play All
      </div>
    </button>
  );
};

export default PlayAllButton;