'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    title: 'CollegeConnect',
    category: 'Full Stack Web App',
    description:
      'A comprehensive college platform with authentication system, MySQL database management, AI chatbot for academic queries, and responsive UI design.',
    features: ['Authentication (Signup/Login)', 'MySQL Database', 'AI Chatbot', 'Responsive UI'],
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    github: 'https://github.com/vidhubala2004-glitch',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Silver Price Prediction',
    category: 'Machine Learning',
    description:
      'Time series forecasting system using historical silver price data. Implements multiple ML models with comprehensive data visualization dashboard.',
    features: ['Time Series Forecasting', 'Linear Regression', 'Random Forest', 'Data Visualization'],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/vidhubala2004-glitch',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Smart Campus Navigation',
    category: 'Android App',
    description:
      'Campus navigation app built with Kotlin and Jetpack Compose. Features Google Maps integration, Firebase auth, and real-time event management.',
    features: ['Google Maps API', 'Firebase Auth', 'Firestore DB', 'Real-time Navigation'],
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Google Maps'],
    github: 'https://github.com/vidhubala2004-glitch',
    gradient: 'from-emerald-500 to-teal-500',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 border-t border-white/5 relative overflow-hidden">
      <div className="pointer-events-none absolute right-10 top-1/3 h-[400px] w-[400px] rounded-full opacity-5 blur-[120px] bg-blue-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400"
          >
            My Creations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[2px] w-12 bg-gradient-to-r from-blue-500 to-purple-500 origin-left"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-500/30 hover:bg-white/[0.08] transition-all duration-500 overflow-hidden"
            >
              {/* Gradient Top Bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${project.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

              <div className="p-6 flex flex-col flex-1">
                {/* Category Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`text-[10px] font-bold tracking-wider uppercase bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent border border-white/10 px-2.5 py-1 rounded-full`}>
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-2">Key Features:</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-[10px] text-gray-500 bg-gray-900/60 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-medium text-gray-400 border border-white/10 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 text-xs font-medium text-white rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
