import React from 'react'
import Home from './Home/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PartnerPage from './Partners/PartnerPage';
import Header from '../components/Header';
function LandingPage() {
  return (
    <div>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list-of-members" element={<PartnerPage />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default LandingPage
