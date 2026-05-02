import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Farewell Website',
      description: 'Full-stack anonymous messaging platform with authentication and department filtering.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
      iconColor: '#b026ff',
      github: 'https://github.com/kani2905/farewell-frontend.git',
    },
    {
      title: 'Healthcare Clinical Documentation AI',
      description: 'Converts doctor-patient conversations into structured notes using AI and speech-to-text.',
      tech: ['FastAPI', 'AI'],
      iconColor: '#00f0ff',
    },
    {
      title: 'DoseZap – Smart IoT Pill Dispenser',
      description: 'IoT-based medication reminder system to ensure timely dosage tracking and alerts.',
      tech: ['IoT', 'Hardware', 'Sensors'],
      iconColor: '#ff2a85',
    },
    {
      title: 'NEURONOTES – AI Learning Assistant',
      description: 'Lecture to notes + quizzes + multilingual translation (Thanglish) platform.',
      tech: ['MERN', 'Whisper API', 'GPT-4'],
      iconColor: '#b026ff',
      github: 'https://github.com/kani2905/NeuroNotes-FullStack.git',
    },
    {
      title: 'ExamShield – Backend',
      description: 'Secure backend architecture and APIs for an automated exam monitoring system.',
      tech: ['Node.js', 'Express', 'MongoDB'],
      iconColor: '#00f0ff',
      github: 'https://github.com/kani2905/Examsheild-backend.git',
    },
    {
      title: 'CylioCare – AI Healthcare Companion',
      description: 'AI-powered medicine dispensing robot with emotional AI support capabilities.',
      tech: ['AI', 'Robotics', 'Python'],
      iconColor: '#ff2a85',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            FEATURED{' '}
            <span
              className="text-[#ff2a85] neon-text"
              style={{ textShadow: '0 0 10px rgba(255,42,133,0.8)' }}
            >
              PROJECTS
            </span>
          </h2>
          <div
            className="h-1 w-24 bg-[#ff2a85] mx-auto rounded-full"
            style={{ boxShadow: '0 0 10px rgba(255,42,133,0.8)' }}
          ></div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-panel p-6 rounded-2xl relative group flex flex-col h-full transition-all duration-500"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
              whileHover={{
                y: -10,
                borderColor: project.iconColor,
                boxShadow: `0 0 20px ${project.iconColor}40, inset 0 0 10px ${project.iconColor}10`,
              }}
            >

              {/* Top Section */}
              <div className="flex justify-between items-start mb-6">

                {/* Icon */}
                <div
                  className="p-3 rounded-xl bg-white/5 transition-colors duration-300"
                  style={{ color: project.iconColor }}
                >
                  <FolderGit2 size={32} />
                </div>

                {/* Action Icons */}
                <div className="flex gap-3 text-gray-400">

                  {/* GitHub (only works for given projects) */}
                  <a
                    href={project.github ? project.github : "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-300"
                  >
                    <FaGithub size={20} />
                  </a>

                  {/* Website / External link (UNCHANGED) */}
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>

                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#b026ff] transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-sm font-mono text-gray-300 group-hover:text-white transition-colors"
                  >
                    {tech}
                    {idx < project.tech.length - 1 && (
                      <span className="text-gray-600 mx-2">•</span>
                    )}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;