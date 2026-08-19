'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Server, 
  Database, 
  Smartphone, 
  Cloud, 
  Cpu,
  Layout
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolioData';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  'Frontend Development': Layout,
  'Backend & APIs': Server,
  'Databases & Caching': Database,
  'Mobile Engineering': Smartphone,
  'Cloud, DevOps & Tools': Cloud,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(SKILL_CATEGORIES[0].category);

  const activeData = SKILL_CATEGORIES.find((c) => c.category === selectedCategory) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-1/3 bottom-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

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
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills & Modern Stack Matrix
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            A comprehensive overview of programming languages, frameworks, cloud infrastructure, and databases I leverage in production.
          </p>
        </motion.div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.category] || Code2;
            const isSelected = selectedCategory === cat.category;
            return (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/20'
                    : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 shadow-sm'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.category}</span>
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        <motion.div
          key={selectedCategory + '-desc'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-8 text-sm text-purple-700 dark:text-purple-300 font-semibold"
        >
          {activeData.description}
        </motion.div>

        {/* Active Category Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {activeData.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="bg-white/95 dark:bg-zinc-950/80 rounded-2xl p-5 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 flex flex-col justify-between shadow-md hover:shadow-lg transition-all backdrop-blur-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      {skill.name}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-full font-bold ${
                        skill.level === 'Expert'
                          ? 'bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30'
                          : skill.level === 'Advanced'
                          ? 'bg-cyan-50 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30'
                          : 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30'
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {skill.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {skill.description}
                    </p>
                  )}
                </div>

                {/* Progress bar indicator */}
                <div className="w-full bg-slate-100 dark:bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      skill.level === 'Expert'
                        ? 'w-[95%] bg-gradient-to-r from-purple-500 to-indigo-500'
                        : skill.level === 'Advanced'
                        ? 'w-[85%] bg-gradient-to-r from-cyan-500 to-blue-500'
                        : 'w-[75%] bg-gradient-to-r from-emerald-500 to-teal-500'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Global Skill Badges Tag Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-8 bg-white/95 dark:bg-zinc-950/80 rounded-3xl border border-slate-200 dark:border-white/10 text-center shadow-xl backdrop-blur-xl"
        >
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Complete Ecosystem & Tooling Summary
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
            React • Next.js • TypeScript • Node.js • Nest.js • Express.js • Laravel • PHP • Flutter • Kotlin • PostgreSQL • MySQL • MongoDB • Redis • SQLite • Firebase • AWS • Azure • GCP • Docker • Nginx • Stripe • WebSockets • Redux • Git • Postman • Jira
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'React', 'Next.js 14', 'TypeScript', 'Node.js', 'Nest.js', 'Express.js',
              'Laravel', 'Flutter', 'Kotlin', 'PostgreSQL', 'MongoDB', 'MySQL',
              'Redis', 'SQLite', 'Firebase', 'AWS', 'Docker', 'WebSockets',
              'Tailwind CSS', 'GraphQL', 'Stripe', 'CI/CD', 'Nginx', 'Git'
            ].map((name) => (
              <span
                key={name}
                className="text-xs px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-purple-50 dark:bg-white/[0.03] dark:hover:bg-purple-500/15 text-slate-800 dark:text-slate-300 hover:text-purple-700 dark:hover:text-white border border-slate-200 dark:border-white/5 hover:border-purple-300 dark:hover:border-purple-500/30 transition-all font-mono font-medium shadow-sm"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
