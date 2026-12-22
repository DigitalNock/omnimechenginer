import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/archivo/wdth.css'
import './styles.css'
import './pages.css'
import App from './App.jsx'

// works at the top of a domain and also inside a folder
const folder = location.pathname.replace(/[^/]*$/, '')

createRoot(document.getElementById('root')).render(<BrowserRouter basename={folder}><App /></BrowserRouter>)
