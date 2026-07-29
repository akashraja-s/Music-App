import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { addAlbumContext } from '../../SongContext';
import toast from 'react-hot-toast';
import { PlayCircle, ArrowLeft, Shuffle } from 'lucide-react';
import { motion } from "framer-motion";

const AlbumDetails = () => {
  const navigate = useNavigate();
  const stateData = useLocation();
  const album = stateData.state;

  const {
    albumActors, albumDescription, albumLanguage,
    albumName, albumReleaseDate, albumThumbnail, allSongsData
  } = album || {};

  const { setSongIndex, setAudioPlayerData, setIsPlaying } = useContext(addAlbumContext);

  const handlePlay = (index) => {
    setSongIndex(index);
    setIsPlaying(true);
    setAudioPlayerData(allSongsData);
    toast.success(`🎵 Now Playing: ${allSongsData[index].songName}`);
  };

  return (
    <motion.section
      className="w-full px-4 md:px-12 py-6 md:py-10 relative"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Sticky Back button — floats within the scrollable content area */}
      <div className="sticky top-0 z-40 -mx-4 md:-mx-12 px-4 md:px-12 py-3 bg-gradient-to-b from-gray-950 via-gray-950/90 to-transparent pointer-events-none">
        <motion.button
          onClick={() => navigate('/')}
          className="pointer-events-auto flex items-center gap-2 bg-gray-800/90 backdrop-blur-md text-white px-3 py-2 rounded-lg text-sm hover:bg-gray-700 transition-all border border-gray-700 shadow-lg w-fit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <ArrowLeft size={16} />
          Back
        </motion.button>
      </div>

      {/* Album header */}
      <motion.header
        className="relative w-full bg-opacity-90 backdrop-blur-lg bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl shadow-2xl flex flex-col md:flex-row items-center gap-6 p-5 md:p-8 border border-gray-700 overflow-hidden"
      >
        <div className="absolute inset-0 bg-accent opacity-10 blur-3xl z-0" />

        {/* Thumbnail */}
        <motion.div className="relative z-10 flex-shrink-0" whileHover={{ scale: 1.04 }}>
          <img
            src={albumThumbnail}
            className="w-44 h-44 md:w-64 md:h-64 object-cover rounded-xl shadow-xl border-2 border-gray-600"
            alt="Album Thumbnail"
          />
        </motion.div>

        {/* Info */}
        <motion.div
          className="relative z-10 font-mono space-y-3 text-center md:text-left w-full"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-6xl font-extrabold tracking-wide text-accent uppercase font-serif break-words">
            {albumName}
          </h1>
          <p className="text-sm md:text-lg text-gray-300">
            By: <span className="text-white font-semibold">{albumActors}</span>
          </p>
          <p className="text-sm md:text-lg text-gray-400 italic">
            {albumDescription?.split(".")[0]}.
          </p>
          <p className="text-xs md:text-md text-gray-500">
            Released on <span className="italic text-white">"{albumReleaseDate}"</span> in {albumLanguage}.
          </p>
        </motion.div>
      </motion.header>

      {/* Play / Shuffle buttons */}
      <div className="mt-6 flex gap-3 flex-wrap">
        <motion.button
          onClick={() => {
            if (allSongsData?.length > 0) {
              setSongIndex(0); setIsPlaying(true); setAudioPlayerData(allSongsData);
              toast.success(`🎶 Playing: ${albumName}`);
            }
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all"
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        >
          <PlayCircle size={18} /> Play All
        </motion.button>

        <motion.button
          onClick={() => {
            if (allSongsData?.length > 0) {
              const shuffled = [...allSongsData].sort(() => Math.random() - 0.5);
              setSongIndex(0); setIsPlaying(true); setAudioPlayerData(shuffled);
              toast.success(`🔀 Shuffling: ${albumName}`);
            }
          }}
          className="flex items-center gap-2 bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-all"
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        >
          <Shuffle size={18} /> Shuffle
        </motion.button>
      </div>

      {/* Song list */}
      <div className="mt-8">
        {/* Table header — hidden on mobile, shown on md+ */}
        <div className="hidden md:grid grid-cols-4 text-sm font-semibold text-gray-400 border-b pb-3 border-gray-700 px-4 mb-2">
          <div className="flex items-center gap-4">
            <span>#</span><span>TRACK</span>
          </div>
          <span>SONG NAME</span>
          <span className="text-center">SINGER</span>
          <span className="text-center">PLAY</span>
        </div>

        <div className="flex flex-col gap-3">
          {allSongsData?.map((song, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-3 md:grid md:grid-cols-4 py-3 px-4 bg-gray-900/50 backdrop-blur-md rounded-xl border border-gray-700 cursor-pointer hover:border-gray-500 transition-all"
              whileHover={{ y: -2 }}
              onClick={() => handlePlay(index)}
            >
              {/* Left: number + thumbnail */}
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-gray-500 text-sm w-5 flex-shrink-0">{index + 1}.</span>
                <img
                  src={song.songThumbnail}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-md object-cover flex-shrink-0 border border-gray-600"
                  alt={song.songName}
                />
                {/* On mobile: show name + singer inline */}
                <div className="md:hidden min-w-0">
                  <p className="text-gray-200 text-sm font-medium truncate">{song.songName}</p>
                  <p className="text-gray-500 text-xs truncate">{song.songSingers}</p>
                </div>
              </div>

              {/* Desktop: song name */}
              <p className="hidden md:block text-gray-200 text-sm truncate pl-2">{song.songName}</p>

              {/* Desktop: singer */}
              <p className="hidden md:block text-gray-400 text-sm text-center truncate">{song.songSingers}</p>

              {/* Play button — always visible, pushed right on mobile */}
              <motion.button
                className="ml-auto md:ml-0 md:flex md:justify-center text-accent hover:text-white transition-colors flex-shrink-0"
                onClick={(e) => { e.stopPropagation(); handlePlay(index); }}
                whileTap={{ scale: 0.9 }}
              >
                <PlayCircle size={26} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default AlbumDetails;