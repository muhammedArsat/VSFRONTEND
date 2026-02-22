import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app/App'
import { AuthProvider } from './contexts/AuthContext'
import {AppProvider} from './contexts/AppContext'
import {Toaster} from 'react-hot-toast'
createRoot(document.getElementById('root')).render(

    <AppProvider>
    <AuthProvider>
      <Toaster/>
      <App />
    </AuthProvider>
    </AppProvider>
    
)
