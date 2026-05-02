import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { Download, Mail, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <h2 className="text-[#b026ff] font-orbitron text-lg md:text-xl tracking-widest mb-2">
            WELCOME TO MY WORLD
          </h2>
          <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-4 text-white leading-tight">
            Hi, I’m <span className="text-[#b026ff] neon-text">Kanishka S</span>
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-300">
            a{' '}
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'MERN Stack Developer',
                2000,
                'AI Project Builder',
                2000,
                'IoT Enthusiast',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-[#00f0ff] neon-text"
              repeat={Infinity}
            />
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
            An enthusiastic Information Technology student and MERN stack developer who enjoys building modern, user-friendly web applications and real-world technology solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link to="projects" smooth={true} duration={500}>
              <button className="flex items-center gap-2 bg-[#b026ff] text-white px-6 py-3 rounded-full font-semibold hover:bg-transparent border-2 border-[#b026ff] hover:neon-border transition-all duration-300 group">
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="contact" smooth={true} duration={500}>
              <button className="flex items-center gap-2 bg-transparent text-white px-6 py-3 rounded-full font-semibold border-2 border-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] transition-all duration-300">
                Contact Me
                <Mail size={18} />
              </button>
            </Link>
            <a href="/RESUME_FINAL.pdf" className="flex items-center gap-2 bg-transparent text-white px-6 py-3 rounded-full font-semibold border-2 border-gray-600 hover:border-white transition-all duration-300">
              Resume
              <Download size={18} />
            </a>
          </div>
        </motion.div>

        {/* Right: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2 flex justify-center items-center"
        >
          <motion.div
            animate={{
              y: [-10, 10, -10],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: 'easeInOut',
            }}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2"
          >
            {/* Glowing border container */}
            <div className="absolute inset-0 rounded-full neon-border border-4 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-2 rounded-full border border-[#00f0ff] opacity-50 animate-[spin_15s_linear_infinite_reverse]"></div>

            {/* Profile Image inner */}
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#b026ff] relative z-10 bg-[#0a0a0f] flex items-center justify-center">
              {/* Fallback image if actual photo is missing, using first letter */}
              <span className="text-8xl font-orbitron text-[#b026ff] font-bold">K</span>
              {/* <img src="/profile.jpg" alt="Kanishka S" className="w-full h-full object-cover" /> */}
            </div>

            {/* Outer Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#b026ff] rounded-full blur-[60px] opacity-20 -z-10"></div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
