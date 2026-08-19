'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '@/data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20 text-xs font-mono font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Work Experience & Timeline
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Hands-on software engineering across established tech organizations, high-velocity startups, and top-tier global freelance marketplaces.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-purple-500 via-indigo-400 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-6 sm:gap-12 pl-10 sm:pl-0`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-white dark:bg-zinc-950 border-2 border-purple-600 dark:border-purple-500 flex items-center justify-center shadow-md shadow-purple-500/30">
                      <div className={`w-2 h-2 rounded-full ${exp.current ? 'bg-emerald-500 animate-ping' : 'bg-purple-600 dark:bg-purple-400'}`} />
                    </div>
                  </div>

                  {/* Experience Card */}
                  <div className="w-full sm:w-1/2">
                    <div className="bg-white/95 dark:bg-zinc-950/80 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 transition-all shadow-xl backdrop-blur-xl">
                      
                      {/* Badge and Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-500/20">
                          {exp.type}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Title & Company */}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {exp.role}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-400 font-semibold mt-1 mb-4">
                        <Building2 className="w-4 h-4" />
                        <span>{exp.company}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">{exp.location}</span>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Responsibilities list */}
                      <ul className="space-y-2 mb-5">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-white/10">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/5 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* Empty space for symmetric alternating layout */}
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
