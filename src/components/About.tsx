'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[300px] w-[300px] rounded-full opacity-5 blur-[100px] bg-blue-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400"
          >
            About Me
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Building Products, Not Just Code
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[2px] w-12 bg-gradient-to-r from-blue-500 to-purple-500 origin-left"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Text Content */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div variants={itemVariants}>
              <p className="text-lg leading-relaxed text-gray-400">
                I am a <span className="text-white font-semibold">B.Tech Information Technology</span> student
                with hands-on experience in full-stack web development, machine learning, and Android development.
                I build <span className="text-purple-400 font-medium">scalable, user-focused applications</span> with
                real-time features and clean UI.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-base leading-relaxed text-gray-500">
                My journey in tech has been driven by a passion for solving real-world problems. From building
                full-stack web applications with the MERN stack to training ML models for time series forecasting,
                I enjoy working across the entire technology spectrum.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-base leading-relaxed text-gray-500">
                I believe in continuous learning and staying updated with the latest technologies. My diverse
                project experience — from campus navigation apps to silver price prediction systems — reflects
                my ability to adapt and deliver solutions across different domains.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-4 flex flex-wrap gap-2.5">
              {['Full Stack Developer', 'ML Enthusiast', 'Problem Solver', 'Team Player', 'Fast Learner', 'Clean Coder'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-gray-400 hover:border-purple-500/30 hover:text-purple-400 transition-all duration-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {[
              {
                icon: (
                  <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m10 15-5-5 5-5M14 5l5 5-5 5" />
                  </svg>
                ),
                value: '3+',
                title: 'Projects Built',
                desc: 'Web, ML & Android',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                  </svg>
                ),
                value: 'MERN',
                title: 'Tech Stack',
                desc: 'MongoDB, Express, React, Node',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                ),
                value: 'B.Tech',
                title: 'Education',
                desc: 'Information Technology',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                value: '3',
                title: 'Certifications',
                desc: 'AWS, Coursera, Cisco',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 border border-white/10 group-hover:border-white/20 transition-all">
                    {card.icon}
                  </div>
                  <span className="text-2xl font-bold tracking-tight text-white">
                    {card.value}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-snug">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
