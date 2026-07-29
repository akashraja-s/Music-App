import React, { useContext, useState } from "react"
import { ContextAPI } from "../Pages/Context"
import { addDoc, collection } from "firebase/firestore"
import { __DB } from "../../Backend/Firebase"
import toast from "react-hot-toast"
import { motion } from "framer-motion"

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
        focus:border-blue-400/70"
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
)

/* ── Component ── */
const AddAlbum = () => {
  const initialAlbumData = {
    albumName: "",
    albumLanguage: "",
    albumType: "",
    albumThumbnail: null,
    albumReleaseDate: "",
    albumDescription: "",
    albumActors: "",
  }

  const [albumData, setAlbumData] = useState(initialAlbumData)
  const {
    albumName, albumLanguage, albumType,
    albumReleaseDate, albumDescription, albumActors,
  } = albumData

  const { uploadOnCloudinary, albumSongs } = useContext(ContextAPI)

  const handleChange = async (event) => {
    const { name, value, type } = event.target
    if (type === "file") {
      toast("Uploading...", { icon: "⌛" })
      const uploadedFileUrl = await uploadOnCloudinary(event)
      setAlbumData({ ...albumData, [name]: uploadedFileUrl })
      toast.success("File uploaded")
    } else {
      setAlbumData({ ...albumData, [name]: value })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (albumSongs.length > 0) {
      const payload = { ...albumData, allSongsData: [...albumSongs] }
      try {
        const albumCollection = collection(__DB, "albumData")
        await addDoc(albumCollection, payload)
        setAlbumData(initialAlbumData)
        toast.success("Album added successfully")
      } catch (error) {
        console.error(error)
      }
    } else {
      toast.error("Please add at least one song")
    }
  }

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
            Add Album Details
          </h2>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7"
        >
          <FormInput index={0} label="Album Name"         name="albumName"         value={albumName}         handleChange={handleChange} />
          <FormInput index={1} label="Album Language"     name="albumLanguage"     value={albumLanguage}     handleChange={handleChange} />
          <FormInput index={2} label="Album Type"         name="albumType"         value={albumType}         handleChange={handleChange} />
          <FormInput index={3} label="Album Thumbnail"    name="albumThumbnail"    type="file"               handleChange={handleChange} />
          <FormInput index={4} label="Album Release Date" name="albumReleaseDate"  value={albumReleaseDate}  handleChange={handleChange} />
          <FormInput index={5} label="Album Actors"       name="albumActors"       value={albumActors}       handleChange={handleChange} />

          {/* Description */}
          <textarea
            name="albumDescription"
            value={albumDescription}
            onChange={handleChange}
            rows="4"
            placeholder="Album Description"
            className="col-span-full rounded-lg p-3 text-sm text-white resize-none outline-none
              bg-white/5 border border-white/10
              hover:border-blue-400/40
              focus:border-blue-400/70
              transition-all duration-200"
            style={{ backdropFilter: "blur(10px)" }}
            onFocus={e => e.target.style.boxShadow = "0 0 16px rgba(59,130,246,0.2)"}
            onBlur={e  => e.target.style.boxShadow = "none"}
          />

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
              Add Album
            </motion.button>
          </div>
        </form>
      </div>
    </motion.section>
  )
}

export default AddAlbum