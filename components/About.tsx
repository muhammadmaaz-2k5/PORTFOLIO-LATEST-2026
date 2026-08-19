'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Server, Smartphone, Globe, ShieldCheck, Zap, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/portfolioData';

const PILLARS = [
  {
    icon: Server,
    title: 'Robust Backend Systems',
    description: 'Specialized in distributed architectures, microservices with Nest.js & Node.js, low-latency WebSocket protocols, and resilient database schemas.',
  },
  {
    icon: Globe,
    title: 'High-Performance Web',
    description: 'Crafting pixel-perfect React and Next.js web applications with server-side rendering, sub-second TTFB, and strict accessibility standards.',
  },
  {
    icon: Smartphone,
    title: 'Cross-Platform Mobile',
    description: 'Published Flutter and Kotlin mobile applications on the Google Play Store with clean MVVM state management and offline synchronization.',
  },
  {
    icon: Zap,
    title: 'Enterprise ERP & POS',
    description: 'Engineered complete point-of-sale platforms, multi-tenant inventory workflows, automated billing, and real-time business intelligence.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>ENGINEERING BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Bridging Architecture, Scalability & Visual Precision
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            From building high-concurrency multiplayer engines to publishing verified Google Play Store apps, I bring full-cycle engineering leadership to every product.
          </p>
        </motion.div>

        {/* Narrative & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Bio Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white/95 dark:bg-zinc-950/80 rounded-3xl p-8 flex flex-col justify-between border border-slate-200 dark:border-white/10 shadow-xl backdrop-blur-xl"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <Code className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span>About Muhammad Maaz</span>
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4 text-sm sm:text-base">
                I am a passionate <strong className="text-slate-900 dark:text-white font-semibold">Full-Stack Software Engineer with 4+ years of hands-on experience</strong> building end-to-end web applications, microservices, mobile apps, and cloud-native solutions.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base mb-6">
                My journey spans full-time engineering at <strong className="text-purple-700 dark:text-purple-300 font-semibold">Spark Zone Technologies</strong>, MERN stack development at <strong className="text-purple-700 dark:text-purple-300 font-semibold">Zidio Development</strong>, and consulting for international clients across Upwork and Fiverr with a 100% 5-star record.
              </p>
            </div>

            {/* Core Values / Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Clean Architecture & Clean Code</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Strict Type Safety with TypeScript</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>REST, GraphQL & WebSocket APIs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Mobile Development (Flutter & Android)</span>
              </div>
            </div>
          </motion.div>

          {/* Key Metrics Bento */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {DEVELOPER_PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/95 dark:bg-zinc-950/80 rounded-3xl p-6 flex flex-col justify-center items-center text-center group border border-slate-200 dark:border-white/10 hover:border-purple-500/50 transition-colors shadow-lg backdrop-blur-xl"
              >
                <span className="text-4xl sm:text-5xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-600 dark:from-purple-400 dark:via-indigo-200 dark:to-cyan-400 group-hover:scale-105 transition-transform">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>

        {/* 4 Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/95 dark:bg-zinc-950/80 rounded-2xl p-6 flex flex-col justify-between border border-slate-200 dark:border-white/10 hover:border-purple-500/50 transition-all shadow-md hover:shadow-lg backdrop-blur-xl"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 flex items-center justify-center mb-4 border border-purple-200 dark:border-purple-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
