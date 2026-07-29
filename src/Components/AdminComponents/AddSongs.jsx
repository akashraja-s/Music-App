import React, { useContext, useState } from 'react';
import { ContextAPI } from '../Pages/Context';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

/* ── Input ── */
const FormInput = ({ label, name, value, type = "text", handleChange, index = 0 }) => (
  <motion.article
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.08 + index * 0.05, duration: 0.4 }}
    className="flex flex-col gap-2 group relative"
  >
    <label
      htmlFor={name}
      className="text-xs font-semibold tracking-widest uppercase"
      style={{ color: "rgba(96,165,250,0.8)" }}
    >
      {label}
    </label>

    <input
      type={type}
      name={name}
      value={type === "file" ? undefined : value}
      id={name}
      onChange={handleChange}
      className="w-full rounded-lg outline-none px-4 py-2.5 text-sm text-white
        bg-white/5 border border-white/10
        transition-all duration-200
        hover:border-blue-400/40
        focus:border-blue-400/70 focus:bg-white/8"
      style={{ backdropFilter: "blur(10px)" }}
      onFocus={e => e.target.style.boxShadow = "0 0 16px rgba(59,130,246,0.2)"}
      onBlur={e  => e.target.style.boxShadow = "none"}
    />

    {/* focus underline */}
    <div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] w-0
        group-focus-within:w-full transition-all duration-400"
      style={{ background: "linear-gradient(90deg, transparent, #3b82f6, transparent)" }}
    />
  </motion.article>
);

/* ── Component ── */
const AddSongs = () => {
  const initialSongData = {
    songName: "",
    songUrl: "",
    songSingers: "",
    songThumbnail: "",
    songMusicDirector: "",
  };

  const [song, setSong] = useState(initialSongData);
  const { songName, songSingers, songMusicDirector } = song;
  const { albumSongs, setAlbumSongs, uploadOnCloudinary } = useContext(ContextAPI);

  const handleChange = async (event) => {
    const { name, value, type } = event.target;
    if (type === "file") {
      toast("Uploading...", { icon: '⌛' });
      const uploadedFileUrl = await uploadOnCloudinary(event);
      setSong({ ...song, [name]: uploadedFileUrl });
      toast.success("File uploaded");
    } else {
      setSong({ ...song, [name]: value });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setAlbumSongs([...albumSongs, song]);
    toast.success("Song added to album list!");
    setSong(initialSongData);
  };

  return (
    <motion.section
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="w-[90%] p-10 rounded-2xl relative overflow-hidden"
      style={{
        background: "rgba(15,23,42,0.85)",
        border: "1px solid rgba(59,130,246,0.18)",
        backdropFilter: "blur(24px)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.45), 0 0 0 1px rgba(59,130,246,0.08)",
      }}
    >
      {/* Subtle blue ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(59,130,246,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* Title */}
        <div className="mb-8 flex items-center gap-3">
          <div style={{
            width: 3,
            height: 28,
            borderRadius: 2,
            background: "linear-gradient(to bottom, #3b82f6, rgba(59,130,246,0.15))",
            flexShrink: 0,
          }} />
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Add Song Details
          </h2>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7"
        >
          <FormInput index={0} label="Song Name"      name="songName"          value={songName}          handleChange={handleChange} />
          <FormInput index={1} label="Song Singer"    name="songSingers"       value={songSingers}       handleChange={handleChange} />
          <FormInput index={2} label="Music Director" name="songMusicDirector" value={songMusicDirector} handleChange={handleChange} />
          <FormInput index={3} label="Song Thumbnail" name="songThumbnail"     type="file"               handleChange={handleChange} />
          <FormInput index={4} label="Song URL"       name="songUrl"           type="file"               handleChange={handleChange} />

          {/* Submit */}
          <div className="col-span-full flex justify-center mt-4">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="font-semibold py-2.5 px-10 rounded-lg text-sm text-white tracking-wide"
              style={{
                background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                boxShadow: "0 6px 20px rgba(37,99,235,0.4)",
                border: "1px solid rgba(96,165,250,0.3)",
              }}
            >
              Add Song
            </motion.button>
          </div>
        </form>
      </div>
    </motion.section>
  );
};

export default AddSongs;