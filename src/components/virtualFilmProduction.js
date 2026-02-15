import React from "react";
import { motion } from "framer-motion";
import ITInfra from "./Assets/IT_Infra.png";
import Printeverest from "./Assets/Printeverest.png";
import vpImage from "./Assets/vp.png";

const AboutVirtualFilm = ({ id }) => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id={id} className="bg-[#050507] text-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeIn}
          className="mb-16 text-center"
        >
          <h1 className="text-4xl md:text-3xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            OUR SERVICES
          </h1>
        </motion.div>

        {/* 1. PrintEverest Section */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-24">
          <div className="w-full md:w-1/2">
            <img
              src={Printeverest}
              alt="PrintEverest"
              className="rounded-3xl shadow-2xl border border-white/10 w-full h-auto max-h-[350px] object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
              1. PrintEverest: Precision at Scale
            </h2>
            <p className="text-pink-400 text-sm font-bold tracking-widest uppercase mb-4">
              The Physical Touchpoint of Your Brand
            </p>
            <p className="text-gray-300 text-sm mb-4">
              PrintEverest is where digital designs take physical form. We
              specialize in high-speed, high-definition output that ranges from
              pocket-sized essentials to "Jumbo" architectural scales.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
              <p>
                <strong>Commercial Printing:</strong> High-quality flyers,
                brochures, ID cards, and visiting cards that make a lasting
                first impression.
              </p>
              <p>
                <strong>Jumbo Plotter Services:</strong> Specialist A0 to A4
                plotter prints for architects, engineers, and designers who
                require technical precision.
              </p>
              <p>
                <strong>Large Format Branding:</strong> Transforming spaces with
                Roll-up standees, Sunboards, HD Photo prints, and premium
                Canvas/Fabric banners.
              </p>
              <p>
                <strong>Custom Solutions:</strong> Specialized coupon books and
                marketing collateral tailored for the Bengaluru retail market
              </p>
            </div>
          </div>
        </div>

        {/* 2. IT Consulting Section  */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 mb-24">
          <div className="w-full md:w-1/2 p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
              2. IT Consulting: Intelligent Infrastructure
            </h2>
            <p className="text-indigo-400 text-sm font-bold tracking-widest uppercase mb-4">
              The Brain Behind the Business
            </p>
            <p className="text-gray-300 text-sm mb-4">
              We don't just provide software; we provide "Smart Solutions" that
              automate and elevate how you work. Our focus is on the
              intersection of the physical and digital worlds.
            </p>
            <div className="space-y-2 text-xs text-gray-300">
              <p>
                <strong>AI Image Applications:</strong> Developing custom AI
                models for image recognition, processing, and generation to
                streamline creative workflows.
              </p>
              <p>
                <strong>IOT Ecosystems:</strong> Connecting hardware and
                software to create "Smart" environments, helping businesses
                monitor and manage assets in real-time.
              </p>
              <p>
                <strong>Strategic Tech Roadmap:</strong> Helping businesses
                integrate the latest technology stacks to stay ahead in an
                AI-driven economy.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <img
              src={ITInfra}
              alt="IT Consulting"
              className="rounded-3xl shadow-2xl border border-white/10 w-full h-auto max-h-[350px] object-cover"
            />
          </div>
        </div>

        {/* 3. VFX & Virtual Film Section */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-12">
          <div className="w-full md:w-1/2">
            <img
              src={vpImage}
              alt="VFX Studio"
              className="rounded-3xl shadow-2xl border border-white/10 w-full h-auto max-h-[350px] object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
              3. VFX & Virtual Film Studio: The Future of Content
            </h2>
            <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-4">
              The Imagination Engine
            </p>
            <p className="text-gray-300 text-sm mb-4">
              Our studio is a playground for creators. By combining traditional
              filmmaking with cutting-edge technology, we help brands and
              filmmakers tell stories that were previously impossible or too
              expensive to shoot.
            </p>
            <div className="space-y-2 text-xs text-gray-300">
              <p>
                <strong>Virtual Production:</strong> Using real-time rendering to
                create immersive environments, reducing the need for on-location
                shoots.
              </p>
              <p>
                <strong>Visual Effects (VFX):</strong> High-end compositing, 3D
                modeling, and digital environments that bring cinematic quality
                to commercials and films.
              </p>
              <p>
                <strong>Hybrid Media:</strong> Leveraging our IT department’s AI
                capabilities to enhance VFX workflows, making high-end
                production accessible to more creators.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVirtualFilm;
