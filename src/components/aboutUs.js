import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaBullseye  } from "react-icons/fa";

const AboutUs = ({ id }) => {
  return (
    <section id={id} className="bg-gradient-to-r from-[#a18cd1] via-[#fbc2eb] to-[#a6c1ee] py-20 text-gray-800 text-center">
     <div className="max-w-4xl mx-auto px-6">
        {/* Left Image / Visual */}
        {/* <motion.img
          src="/team.jpg"
          alt="Our Creative Team"
          className="rounded-2xl shadow-2xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        /> */}

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-4xl font-extrabold mb-4 text-gray-900">
            About <span className="text-purple-700">Us</span>
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Founded in 2024, Aimoren Digital Solutions is a multidimensional
            technology and creative hub based in Bengaluru. We bridge the gap
            between imagination and reality by offering an integrated ecosystem
            of AI-driven IT consulting, high-end VFX and Virtual Film
            production, and precision-led digital printing through our division,
            PrintEverest
          </p>
        </motion.div>
      </div>

      {/* Mission / Vision / Values */}
      <motion.div
        className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-8 px-6 justify-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
           <div className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] shadow-xl p-10 hover:scale-105 transition-all duration-300 flex flex-col items-center"> 
        <div className="w-16 h-16 bg-white/50 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <FaBullseye className="text-4xl text-purple-600 mb-3" />
</div>
          <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
          <p className="text-gray-700">
            "At Aimoren, our mission is to empower businesses and creators with
            the tools of the future. Whether it is through intelligent IOT
            applications, immersive visual storytelling, or high-impact physical
            media, we provide the technical backbone and creative spark needed
            to bring complex ideas to life in a digital-first world."
          </p>
        </div>

       <div className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] shadow-xl p-10 hover:scale-105 transition-all duration-300 flex flex-col items-center">
        <div className="w-16 h-16 bg-white/50 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <FaUsers className="text-4xl text-pink-600 " /></div>
          <h3 className="text-xl font-semibold mb-2">Why Us!?</h3>
          <p className="text-gray-700">
            "Located in the heart of WhiteField, we understand the fast-paced
            demands of India’s Silicon Valley. Aimoren Digital Solutions is
            uniquely positioned to handle the entire lifecycle of a brand—from
            coding the logic and visualizing the story to delivering 'High Quality'
            prints that command attention."
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutUs;
