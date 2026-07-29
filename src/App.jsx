import React, { useContext, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import NavBarContainer from './Components/NavBarComponents/NavBarContainer'
import ScrollBackground from './Components/Utilities/Scrollbackground'
import CustomAudioPlayer from './Components/Utilities/CustomAudioPlayer'
import { addAlbumContext } from './Components/SongContext'

const injectStyles = () => {
  if (document.getElementById('entrance-styles')) return
  const style = document.createElement('style')
  style.id = 'entrance-styles'
  style.textContent = `
    @keyframes entranceFade {
      from { opacity: 0; transform: translateY(16px); filter: blur(3px); }
      to   { opacity: 1; transform: translateY(0);    filter: blur(0);   }
    }
    .nav-enter {
      opacity: 0;
      animation: entranceFade 0.5s cubic-bezier(0.22,1,0.36,1) 0s forwards;
    }
    .page-enter {
      opacity: 0;
      animation: entranceFade 0.55s cubic-bezier(0.22,1,0.36,1) 0.12s forwards;
    }
    .page-enter-retrigger {
      opacity: 0;
      animation: entranceFade 0.55s cubic-bezier(0.22,1,0.36,1) 0s forwards;
    }
    [data-enter] {
      opacity: 0;
      animation: entranceFade 0.5s cubic-bezier(0.22,1,0.36,1) forwards;
    }
    [data-enter="1"] { animation-delay: 0.10s; }
    [data-enter="2"] { animation-delay: 0.18s; }
    [data-enter="3"] { animation-delay: 0.26s; }
    [data-enter="4"] { animation-delay: 0.34s; }
    [data-enter="5"] { animation-delay: 0.42s; }
    [data-enter="6"] { animation-delay: 0.50s; }
  `
  document.head.appendChild(style)
}

const useRouteEntrance = () => {
  const location = useLocation()
  useEffect(() => {
    const el = document.getElementById('page-outlet')
    if (!el) return
    el.classList.remove('page-enter', 'page-enter-retrigger')
    void el.offsetWidth
    el.classList.add('page-enter-retrigger')
  }, [location.pathname])
}

const App = () => {
  useEffect(() => { injectStyles() }, [])
  useRouteEntrance()

  const { audioPlayerData } = useContext(addAlbumContext)

  return (
    <section className='w-full text-white'>
      <ScrollBackground />
      <Toaster position='top-center' />

      <div className='nav-enter'>
        <NavBarContainer />
      </div>

      <div
        id='page-outlet'
        className='page-enter'
        style={{ paddingBottom: audioPlayerData?.length > 0 ? '90px' : '0px' }}
      >
        <Outlet />
      </div>

      {/* ✅ Player is here — outside every scroll container, always fixed to bottom */}
      {audioPlayerData?.length > 0 && (
        <CustomAudioPlayer tracks={audioPlayerData} />
      )}
    </section>
  )
}

export default App