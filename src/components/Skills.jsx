import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Users, Layers, Terminal, Globe, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Problem Solving',
      icon: <Brain className="text-[#00f0ff] w-8 h-8 mb-4" />,
      skills: [
        { name: 'Data Structures', percent: 80 },
        { name: 'Algorithms', percent: 75 },
        { name: 'Debugging', percent: 85 },
      ]
    },
    {
      title: 'Soft Skills',
      icon: <Users className="text-[#00f0ff] w-8 h-8 mb-4" />,
      skills: [
        { name: 'Team Leadership', percent: 90 },
        { name: 'Communication', percent: 85 },
        { name: 'Project Management', percent: 80 },
        { name: 'Adaptability', percent: 90 },
      ]
    },
    {
      title: 'MERN Stack Development',
      icon: <Layers className="text-[#00f0ff] w-8 h-8 mb-4" />,
      skills: [
        { name: 'Node.js', percent: 90 },
        { name: 'React', percent: 85 },
        { name: 'Express.js', percent: 80 },
        { name: 'MongoDB', percent: 85 },
      ]
    },
    {
      title: 'Programming Languages',
      icon: <Terminal className="text-[#00f0ff] w-8 h-8 mb-4" />,
      skills: [
        { name: 'Java', percent: 90 },
        { name: 'JavaScript', percent: 85 },
        { name: 'C++', percent: 70 },
      ]
    },
    {
      title: 'Web Development',
      icon: <Globe className="text-[#00f0ff] w-8 h-8 mb-4" />,
      skills: [
        { name: 'HTML', percent: 95 },
        { name: 'CSS', percent: 85 },
        { name: 'Responsive Design', percent: 90 },
        { name: 'BootStrap', percent: 90 },
        { name: 'Tailwind CSS', percent: 70 },
      ]
    },
    {
      title: 'Tools & Frameworks',
      icon: <Wrench className="text-[#00f0ff] w-8 h-8 mb-4" />,
      skills: [
        { name: 'Git & GitHub', percent: 90 },
        { name: 'VS Code', percent: 95 },
        { name: 'IntelliJ IDEA', percent: 85 },
        { name: 'Postman', percent: 90 },
        { name: 'Antigravity', percent: 85 },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
            MY <span className="text-[#00f0ff] neon-text" style={{ textShadow: '0 0 10px rgba(0,240,255,0.8)' }}>SKILLS</span>
          </h2>
          <div className="h-1 w-24 bg-[#00f0ff] mx-auto rounded-full" style={{ boxShadow: '0 0 10px rgba(0,240,255,0.8)' }}></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="gradient-border-card p-6 transition-transform duration-300 flex flex-col justify-between"
            >
              <div>
                {category.icon}
                <h3 className="text-xl font-orbitron font-semibold text-white mb-6">
                  {category.title}
                </h3>

                <div className="space-y-6">
                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="w-full">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                        <span className="text-sm font-medium text-[#00f0ff]">{skill.percent}%</span>
                      </div>
                      <div className="w-full bg-gray-800/50 rounded-full h-2.5 overflow-hidden backdrop-blur-sm border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                          className="h-2.5 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#b026ff] relative"
                        >
                          <div className="absolute top-0 right-0 bottom-0 left-0" style={{ boxShadow: 'inset 0 0 10px rgba(255,255,255,0.5)' }}></div>
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
