import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import VirtualFilmProduction from "./components/virtualFilmProduction";
import AboutUs from "./components/aboutUs";
import ContactUs from "./components/contactUs";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center" }}>
        <Routes>
          <Route path="/" element={<Header />} />
          <Route path="/services" element={<VirtualFilmProduction />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;
