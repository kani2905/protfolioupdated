import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';

const Achievements = () => {
  const achievementsList = [
    'Organized Department Symposium successfully.',
    'Built multiple real-world projects solving actual problems.',
    'Strong focus and practical experience in AI, IoT, and Healthcare technologies.',
  ];

  return (
    <section id="achievements" className="py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            KEY <span className="text-[#ff2a85] neon-text" style={{ textShadow: '0 0 10px rgba(255,42,133,0.8)' }}>ACHIEVEMENTS</span>
          </h2>
          <div className="h-1 w-24 bg-[#ff2a85] mx-auto rounded-full" style={{ boxShadow: '0 0 10px rgba(255,42,133,0.8)' }}></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-panel p-8 md:p-12 rounded-2xl relative overflow-hidden group border border-[#ff2a85]/30 hover:border-[#ff2a85]/60 transition-colors duration-500"
          style={{ boxShadow: '0 0 30px rgba(255,42,133,0.1)' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff2a85]/10 rounded-full blur-[80px] -z-10"></div>
          
          <div className="flex items-center justify-center mb-8">
            <Trophy size={48} className="text-[#ff2a85] drop-shadow-[0_0_15px_rgba(255,42,133,0.8)]" />
          </div>

          <ul className="space-y-6">
            {achievementsList.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 text-lg text-gray-300 bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors"
              >
                <Star className="text-[#00f0ff] mt-1 flex-shrink-0 drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]" size={24} />
                <span className="leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
