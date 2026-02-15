import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function FooterMiniBigger() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white py-2">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Social Icons with Neon Glow & Zoom */}
        <div className="flex gap-3">
          <a
            href="#"
            className="p-3 rounded-full bg-gray-900/30 shadow-[0_0_10px_cyan]  transform  transition duration-300"
          >
            <FaFacebookF className="w-5 h-5 text-cyan-400" />
          </a>
          <a
            href="#"
            className="p-3 rounded-full bg-gray-900/30 shadow-[0_0_10px_purple]   transition duration-300"
          >
            <FaTwitter className="w-5 h-5 text-purple-400" />
          </a>
          <a
            href="#"
            className="p-3 rounded-full bg-gray-900/30 shadow-[0_0_10px_pink] transform transition duration-300"
          >
            <FaInstagram className="w-5 h-5 text-pink-400" />
          </a>
          <a
            href="#"
            className="p-3 rounded-full bg-gray-900/30 shadow-[0_0_10px-indigo] transition duration-300"
          >
            <FaLinkedinIn className="w-5 h-5 text-indigo-400" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center sm:text-right">
          <p className="text-sm text-white/80">© 2025 Aimoren Digital Solutions</p>
        </div>
      </div>
    </footer>
  );
}
