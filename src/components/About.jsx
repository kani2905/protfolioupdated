import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            <span className="text-[#b026ff] neon-text">ABOUT</span> ME
          </h2>
          <div className="h-1 w-24 bg-[#b026ff] mx-auto rounded-full neon-border"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              I am currently pursuing <span className="text-[#00f0ff] font-semibold">B.Tech in Information Technology</span> at Sona College of Technology (2023–2027). 
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I am passionate about full-stack development, AI-based applications, and real-world problem-solving systems. 
            </p>
            <p className="text-gray-300 text-lg leading-relaxed border-l-4 border-[#b026ff] pl-4 italic bg-white/5 py-3 pr-3 rounded-r-lg">
              "My goal is to become a skilled software engineer and build scalable, intelligent solutions that create impact."
            </p>
          </motion.div>

          {/* Right: Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="glass-panel p-8 rounded-2xl neon-border relative overflow-hidden group hover:neon-border-hover transition-all duration-300">
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#b026ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <h3 className="text-2xl font-orbitron font-semibold text-white mb-6 flex items-center gap-3">
                <GraduationCap className="text-[#b026ff]" size={28} />
                Education
              </h3>
              
              <div className="space-y-5 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-[#b026ff]/20 rounded-lg text-[#b026ff]">
                    <Target size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">B.Tech Information Technology</h4>
                    <p className="text-[#00f0ff] text-sm mt-1">Currently in 3rd Year</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-[#b026ff]/20 rounded-lg text-[#b026ff]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-200">Sona College of Technology</h4>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-[#b026ff]/20 rounded-lg text-[#b026ff]">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-300">2023 – 2027</h4>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
