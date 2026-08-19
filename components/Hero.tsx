'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Download, Mail, Smartphone, ExternalLink, Terminal, CheckCircle2 } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '@/components/Icons';
import { DEVELOPER_PROFILE } from '@/data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      {/* Subtle grid lines background */}
      <div className="absolute inset-0 bg-cyber-grid-light dark:bg-cyber-grid bg-grid-pattern opacity-60 dark:opacity-40 pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Intro & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-xs font-semibold text-purple-700 dark:text-purple-300 mb-6 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Available for Full-time Roles & Projects</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-5">
              Hi, I'm{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 dark:from-purple-400 dark:via-indigo-300 dark:to-cyan-400">
                {DEVELOPER_PROFILE.name}
              </span>
              <br />
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-700 dark:text-slate-300 block mt-2">
                Full-Stack Software Engineer
              </span>
            </h1>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mb-8">
              {DEVELOPER_PROFILE.bioShort} Over{' '}
              <strong className="text-slate-900 dark:text-slate-200 font-semibold">4+ years</strong>{' '}
              delivering production-grade SaaS, high-concurrency backends, and published Google Play apps.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-purple-600/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:border-purple-500/50 hover:text-purple-600 dark:hover:text-white transition-all shadow-sm"
              >
                <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Contact Me</span>
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:border-cyan-500/50 text-slate-800 dark:text-slate-300 font-semibold text-sm transition-all shadow-sm"
              >
                <Download className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Resume</span>
              </button>
            </div>

            {/* Quick Social & Developer Links */}
            <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400 text-xs">
              <span className="font-mono text-slate-400 uppercase tracking-wider text-[11px]">Connect:</span>
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:text-purple-600 dark:hover:text-white hover:border-purple-500/50 transition-colors shadow-sm"
                aria-label="GitHub Profile"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={DEVELOPER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-colors shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={DEVELOPER_PROFILE.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/50 transition-colors shadow-sm"
                aria-label="Google Play Store Developer Page"
              >
                <Smartphone className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: High-Tech Avatar Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-cyan-500/10 to-transparent rounded-3xl blur-2xl -z-10" />

            <div className="relative rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-zinc-950/80 shadow-2xl backdrop-blur-xl overflow-hidden">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-purple-700 dark:text-purple-300 font-semibold">
                  <Terminal className="w-3 h-3" />
                  <span>maaz.config.ts</span>
                </div>
              </div>

              {/* Developer Avatar & Visual Card */}
              <div className="relative aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden mb-6 border border-purple-500/30 group shadow-md">
                <Image
                  src={DEVELOPER_PROFILE.avatarImage}
                  alt={DEVELOPER_PROFILE.name}
                  fill
                  priority
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-medium">
                  <span className="px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-500/40 backdrop-blur-md">
                    Muhammad Maaz
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 backdrop-blur-md text-cyan-300">
                    4+ Yrs Exp
                  </span>
                </div>
              </div>

              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/5">
                  <div className="text-xl font-bold text-slate-900 dark:text-white font-mono">
                    35+
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    Shipped Projects
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/5">
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                    100%
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    Upwork Success Score
                  </div>
                </div>
              </div>

              {/* Floating tech badge chips */}
              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-200 dark:border-white/10">
                {['Next.js', 'React', 'Node.js', 'Nest.js', 'TypeScript', 'Flutter', 'Docker', 'PostgreSQL'].map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20 font-mono font-medium"
                  >
                    #{tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
