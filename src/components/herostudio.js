import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiFillHome } from "react-icons/ai";
import { MdOutlineDesignServices, MdContacts } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";

export default function HeroHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }


  const navItems = [
    { title: "Home", icon: <AiFillHome />, path: "/" },
    { title: "Services", icon: <MdOutlineDesignServices />, path: "/services" },
    { title: "About Us", icon: <FiUsers />, path: "/about" },
    { title: "Contact Us", icon: <MdContacts />, path: "/contact" },
  ];

  const pathToId = {
    "/": "top",
    "/services": "services",
    "/about": "about",
    "/contact": "contact",
  };

  const cardVariants = {
    hidden: (i) => ({ opacity: 0, x: i % 2 === 0 ? -50 : 50 }),
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.2, duration: 0.8 },
    }),
  };
  return (
    <div className="relative w-full min-h-6xl overflow-hidden bg-[#050507]">
      {/* HEADER */}
      <header className="fixed top-0 left-0 z-50 w-full border-b-2 backdrop-blur-xl bg-black/20 border-white/10">
        <div className="flex items-center justify-between px-6 py-5 mx-auto max-w-7xl">
          <h1 className="text-white text-2xl font-extrabold tracking-wide drop-shadow-[0_0_15px_#b14caa]">
            Aimoren Digital Solutions
          </h1>
          <button 
            className="text-white text-3xl md:hidden z-[60]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>

          <nav className="hidden gap-8 md:flex">
            {navItems.map((item, i) => {
              const id = pathToId[item.path];
              if (id) {
                return (
                  <button
                    key={i}
                    onClick={() => {
                      if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
                      else scrollToSection(id);
                    }}
                    className="flex items-center gap-2 text-gray-300 transition-all duration-300 group hover:text-white"
                  >
                    <span className="text-sm neon-text">{item.icon}</span>
                    <span className="relative text-sm font-medium">
                      {item.title}
                      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-pink-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </button>
                );
              }
              return (
                <Link
                  key={i}
                  to={item.path}
                  className="flex items-center gap-2 text-gray-300 transition-all duration-300 group hover:text-white"
                >
                  <span className="text-sm neon-text">{item.icon}</span>
                  <span className="relative text-sm font-medium">
                    {item.title}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-pink-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              );
            })}
          </nav>
          <AnimatePresence>
            {isOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-full left-0 w-full bg-[#0b0b0e] border-b border-white/10 flex flex-col items-start p-6 gap-6 md:hidden z-50"
              >
                {navItems.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsOpen(false);
                      const id = pathToId[item.path];
                      if (id) {
                        if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
                        else scrollToSection(id);
                      } else {
                        navigate(item.path);
                      }
                    }}
                    className="flex items-center gap-4 text-gray-300 text-lg w-full hover:text-white transition-colors"
                  >
                    <span className="text-pink-500">{item.icon}</span>
                    {item.title}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      {/* HERO */}
      <main className="flex flex-col items-center justify-center min-h-screen pt-20 pb-20 px-6 mx-auto max-w-6xl relative z-20">
          {/* Box 1: Modern Roots*/}
          <motion.div
           initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          className="text-center"
          >
            <div className="flex items-center gap-4 mb-6">
              {/* <FiClock className="text-pink-500 text-2xl group-hover:scale-110 transition-transform" />
              <span className="text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-400 bg-clip-text text-xl font-bold uppercase tracking-wider">
                Modern Roots:
              </span> */}
              <h2
                className=" text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400 bg-clip-text 
                 text-2xl md:text-5xl font-black uppercase tracking-tighter leading-[1.1] md:leading-[1.05] text-relaxed md:text-center"
              >
                "A forward-thinking venture established in 2024 to redefine
                integrated digital services."
              </h2>
            </div>
            {/* <p className="text-gray-300 text-lg leading-relaxed md:pl-10">
              "A forward-thinking venture established in 2024 to redefine
              integrated digital services."
            </p> */}
          </motion.div>

          {/* Box 2: Versatility */}
          {/* <motion.div
            custom={1}
            variants={cardVariants}
            viewport={{ once: true }}
            className="w-full md:w-2/3 p-6 md:p-8   backdrop-blur-md shadow-2xl  transition-all group"
          >
            <div className="flex items-center gap-4 mb-3">
              <FiMaximize className="text-purple-400 text-2xl group-hover:scale-110 transition-transform" />
              <span className="text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-400 bg-clip-text text-xl font-bold uppercase tracking-wider">
                Versatility:
              </span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed md:pl-10">
              "From A0-sized blueprints to AI-powered image algorithms, we
              master every scale of digital production."
            </p>
          </motion.div> */}

          {/* Box 3: One-Stop Hub  */}
          {/* <motion.div
            custom={2}
            viewport={{ once: true }}
            variants={cardVariants}
            className="w-full md:w-2/3 p-6 md:p-8   backdrop-blur-md shadow-2xl  transition-all group"
          >
            <div className="flex items-center gap-4 mb-3">
              <FiUmbrella className="text-indigo-400 text-2xl group-hover:scale-110 transition-transform" />
              <span className="text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-400 bg-clip-text text-xl font-bold uppercase tracking-wider">
                One-Stop Hub:
              </span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed md:pl-10">
              "Under the Aimoren umbrella, we combine the reliability of
              traditional production with the infinite possibilities of Virtual
              and Artificial Intelligence."
            </p>
          </motion.div> */}
       

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex gap-6 mt-12"
        ></motion.div>
      </main>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
}
