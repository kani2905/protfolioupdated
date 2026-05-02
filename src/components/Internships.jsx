import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

const Internships = () => {
  const experiences = [
    {
      role: 'Full Stack Java Developer Intern',
      company: 'Infosys Springboard',
      duration: 'Nov 2025 – Jan 2026 (2 Months)',
      location: 'Remote',
      description: 'Worked on Java backend development and real-world application logic.',
      achievements: [],
      tech: ['Java', 'Backend Development'],
      color: '#b026ff',
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'VaultofCodes',
      duration: 'June 2025 (1 Month)',
      location: 'Remote',
      description: 'Worked on building responsive web applications with focus on frontend and backend integration.',
      achievements: [
        'Built responsive web apps',
        'Improved UI/UX',
        'Worked with development team',
        'Followed best practices',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
      color: '#00f0ff',
    },
  ];

  const timeline = [
    { year: '2025', title: 'Java Developer Intern (Infosys Springboard)' },
    { year: '2025', title: 'Web Developer Intern (VaultofCodes)' },
    { year: '2024', title: 'Hackathon Participation' },
    { year: '2023', title: 'Certification Achievement' },
  ];

  return (
    <section id="internships" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            PROFESSIONAL <span className="text-[#b026ff] neon-text">EXPERIENCE</span>
          </h2>
          <div className="h-1 w-24 bg-[#b026ff] mx-auto rounded-full neon-border"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Internship Cards */}
          <div className="lg:col-span-8 space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, margin: '-50px' }}
                className="glass-panel p-8 rounded-2xl relative group overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                {/* Glow Effect Background */}
                <div 
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ backgroundColor: exp.color }}
                ></div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 relative z-10">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <span 
                        className="px-3 py-1 text-xs font-semibold rounded-full border bg-black/50"
                        style={{ color: exp.color, borderColor: exp.color }}
                      >
                        Internship
                      </span>
                    </div>
                    <div className="text-xl text-gray-300 font-medium flex items-center gap-2">
                      <Briefcase size={18} style={{ color: exp.color }} />
                      {exp.company}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 mb-6 text-sm text-gray-400 relative z-10">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-[#b026ff]" />
                    {exp.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#b026ff]" />
                    {exp.location}
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed relative z-10">
                  {exp.description}
                </p>

                {exp.achievements.length > 0 && (
                  <div className="mb-6 relative z-10">
                    <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <Award size={18} className="text-[#00f0ff]" />
                      Key Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx} className="text-gray-400 flex items-start gap-2">
                          <span className="text-[#00f0ff] mt-1">▹</span> {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 relative z-10">
                  {exp.tech.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="px-4 py-1.5 text-sm font-mono text-gray-200 bg-white/5 rounded border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Timeline */}
          <div className="lg:col-span-4 relative pl-8 lg:pl-12">
            {/* Vertical Line */}
            <div className="absolute top-0 bottom-0 left-[19px] lg:left-[35px] w-0.5 bg-gradient-to-b from-[#b026ff] via-[#00f0ff] to-transparent neon-border shadow-[0_0_10px_rgba(176,38,255,0.8)]"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  {/* Timeline Node */}
                  <div className="absolute -left-10 lg:-left-12 top-1.5 w-4 h-4 rounded-full bg-black border-2 border-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.8)] group-hover:bg-[#00f0ff] group-hover:scale-125 transition-all duration-300 z-10"></div>
                  
                  {/* Content */}
                  <div className="glass-panel p-5 rounded-xl border border-white/5 group-hover:border-[#00f0ff]/50 transition-colors duration-300">
                    <span className="text-[#00f0ff] font-orbitron font-bold text-xl block mb-2">{item.year}</span>
                    <h4 className="text-white text-lg font-medium">{item.title}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Internships;
