import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative z-10 border-t border-white/10 mt-10">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            LET'S <span className="text-[#b026ff] neon-text">CONNECT</span>
          </h2>
          <div className="h-1 w-24 bg-[#b026ff] mx-auto rounded-full neon-border mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            I'm currently looking for new opportunities and collaborations. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16"
        >
          <a
            href="mailto:kanishka.it27@gmail.com"
            className="flex items-center gap-3 px-8 py-4 glass-panel rounded-full text-white font-semibold hover:border-[#ff2a85] hover:shadow-[0_0_15px_rgba(255,42,133,0.4)] transition-all duration-300 w-full md:w-auto"
          >
            <Mail className="text-[#ff2a85]" size={24} />
            kanishka.it27@gmail.com
          </a>
          
          <a
            href="https://github.com/kani2905"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-8 py-4 glass-panel rounded-full text-white font-semibold hover:border-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300 w-full md:w-auto"
          >
            <FaGithub className="text-[#00f0ff]" size={24} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/kanishka-it"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-8 py-4 glass-panel rounded-full text-white font-semibold hover:border-[#b026ff] hover:shadow-[0_0_15px_rgba(176,38,255,0.4)] transition-all duration-300 w-full md:w-auto"
          >
            <FaLinkedin className="text-[#b026ff]" size={24} />
            LinkedIn
          </a>
        </motion.div>

        {/* Footer info & Scroll up */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 font-orbitron text-sm">
            © {new Date().getFullYear()} Kanishka S. All rights reserved.
          </p>
          <Link to="home" smooth={true} duration={500} className="cursor-pointer">
            <div className="p-3 bg-white/5 rounded-full hover:bg-[#b026ff] hover:text-white text-gray-400 transition-all duration-300 hover:shadow-[0_0_15px_rgba(176,38,255,0.6)]">
              <ArrowUp size={20} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;
