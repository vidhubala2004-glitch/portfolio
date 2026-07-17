'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'Python', 'PHP', 'Java', 'C', 'C++'],
  },
  {
    title: 'Web Development',
    skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS'],
  },
  {
    title: 'Database',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['GitHub', 'VS Code', 'Firebase', 'Google Maps API'],
  },
  {
    title: 'ML & Data',
    skills: ['Machine Learning', 'Data Analysis', 'Linear Regression', 'Random Forest'],
  },
  {
    title: 'Mobile',
    skills: ['Kotlin', 'Jetpack Compose', 'Android Development'],
  },
];

const skillLevels = [
  { name: 'JavaScript / React', level: 85 },
  { name: 'Node.js / Express', level: 80 },
  { name: 'Python / ML', level: 70 },
  { name: 'Database (MySQL/MongoDB)', level: 75 },
  { name: 'Android (Kotlin)', level: 65 },
  { name: 'HTML / CSS', level: 90 },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 border-t border-white/5 relative overflow-hidden bg-gray-950/50">
      <div className="pointer-events-none absolute left-10 top-10 h-[300px] w-[300px] rounded-full opacity-5 blur-[100px] bg-purple-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400"
          >
            Tech Stack
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Skills & Technologies
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[2px] w-12 bg-gradient-to-r from-blue-500 to-purple-500 origin-left"
          />
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="flex flex-col p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300 group"
            >
              <h3 className="mb-4 text-lg font-semibold text-white group-hover:text-purple-400 transition-colors flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-gray-900/60 px-3 py-1.5 text-xs font-medium text-gray-400 hover:border-purple-500/40 hover:bg-purple-500/5 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Progress Bars */}
        <div className="max-w-3xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-xl font-bold text-white mb-8 text-center"
          >
            Proficiency Levels
          </motion.h3>
          <div className="flex flex-col gap-5">
            {skillLevels.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              >
                <div className="flex items-center justify-between text-sm font-medium mb-2">
                  <span className="text-gray-300">{skill.name}</span>
                  <span className="text-purple-400">{skill.level}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.6 + i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
