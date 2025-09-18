import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import LoginPage from './Pages/LoginPage/LoginPage.jsx'
import Homepage from './Pages/HomePage/Homepage.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const root = document.getElementById("root");
ReactDOM.createRoot(root).render(

  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/home" element={<Homepage />} />


    </Routes>
  </BrowserRouter>

)
