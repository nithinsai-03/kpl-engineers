import React from 'react'
import { createRoot } from 'react-dom/client'
import Home from './Home.jsx'
import { setupDialog } from './content.js'

setupDialog(() => 0)
createRoot(document.getElementById('root')).render(React.createElement(Home))
