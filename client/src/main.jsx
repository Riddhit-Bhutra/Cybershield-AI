import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css' // ← important for Tailwind styles
import { BrowserRouter } from 'react-router-dom'
import AppContextProvider from "./context/AppContext";
ReactDOM.createRoot(document.getElementById('root')).render(
    <AppContextProvider>
    <BrowserRouter>
        <App />
    </BrowserRouter>
    </AppContextProvider>
)
