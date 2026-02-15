import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AiFillHome,
  AiOutlineMail,
  AiOutlineCamera,
  AiOutlineVideoCamera,
  AiOutlineLaptop,
  AiOutlineRead,
  AiOutlineMenu,
  AiOutlineClose
} from "react-icons/ai";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { MdDesignServices, MdMovie, MdCameraRoll } from "react-icons/md";
import { FaVrCardboard, FaBlog } from "react-icons/fa";
import headerWave from "./header wave.svg"; // make sure file path is correct
import ContactUs from "./contactUs";
import AboutUs from "./aboutUs";
import Footer from "./footer";
import AboutVirtualFilm from "./virtualFilmProduction";
import HeroSciFi from "./herostudio";
export default function EstudioWebsite() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const portfolio = [
    { id: 1, title: "Brand Identity", desc: "Logo, color system, type scale." },
    { id: 2, title: "Web Design", desc: "Responsive UI and interactions." },
    { id: 3, title: "Motion", desc: "Micro-interactions & hero loops." },
    { id: 4, title: "Illustration", desc: "Custom vector artwork." },
  ];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Contact sent:", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  }

  // Smooth scroll function
  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-100 text-slate-800 relative">
<HeroSciFi></HeroSciFi>

  <AboutVirtualFilm id="services" />
  <AboutUs id="about" />
  {/* CONTACT */}
  <ContactUs id="contact" />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
