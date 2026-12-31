import React from 'react'
import Home from './Home/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
function LandingPage() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default LandingPage
