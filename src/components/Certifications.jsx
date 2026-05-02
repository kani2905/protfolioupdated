import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    { title: 'Programming in Java', issuer: 'Infosys Springboard', color: '#b026ff' },
    { title: 'Data Structures Using Java', issuer: 'Infosys Springboard', color: '#00f0ff' },
    { title: 'Introduction to Internet of Things', issuer: 'NPTEL', color: '#ff2a85' },
    { title: 'Design Thinking Primer', issuer: 'NPTEL', color: '#b026ff' },
    { title: 'Data Processing and Visualisation', issuer: 'Accenture', color: '#00f0ff' },
    { title: 'Digital 101', issuer: 'NASSCOM', score: '95%', color: '#00ffaa' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="certifications" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            MY <span className="text-[#00f0ff] neon-text" style={{ textShadow: '0 0 10px rgba(0,240,255,0.8)' }}>CERTIFICATIONS</span>
          </h2>
          <div className="h-1 w-24 bg-[#00f0ff] mx-auto rounded-full" style={{ boxShadow: '0 0 10px rgba(0,240,255,0.8)' }}></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-panel p-6 rounded-xl flex items-start gap-4 group transition-all duration-300 relative overflow-hidden"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ backgroundColor: cert.color }}
              ></div>

              <div 
                className="mt-1 p-3 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors"
                style={{ color: cert.color, boxShadow: `inset 0 0 10px ${cert.color}20` }}
              >
                <Award size={24} />
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#00f0ff] transition-colors mb-1">
                  {cert.title}
                </h3>
                <p className="text-gray-400 text-sm flex items-center gap-1">
                  <CheckCircle2 size={14} style={{ color: cert.color }} />
                  {cert.issuer}
                </p>
                {cert.score && (
                  <div className="mt-3 inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#00ffaa]/10 text-[#00ffaa] border border-[#00ffaa]/30">
                    Score: {cert.score}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
