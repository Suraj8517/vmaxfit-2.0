import React from 'react'
import Home from './Home/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PartnerPage from './Partners/PartnerPage';
import Header from '../components/Header';
import Careers from './Career/Careers';
import ContactUs from './Contact/ContactUs';
import NotFound from './NotFound/404';
function LandingPage() {
  return (
    <div>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list-of-members" element={<PartnerPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default LandingPage
