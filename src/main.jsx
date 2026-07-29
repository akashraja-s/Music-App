import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Routers from './Components/RouterComponents/Routers.jsx'
import Context from './Components/Pages/Context.jsx'
import SongContext from './Components/SongContext.jsx'

const root = document.getElementById('root')

if (!root) throw new Error('Root element #root not found in index.html')

createRoot(root).render(
  <React.StrictMode>
    <SongContext>             
      <Context>
        <Routers />
      </Context>
    </SongContext>
  </React.StrictMode>
)