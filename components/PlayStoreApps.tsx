'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Smartphone, Star, ShieldCheck, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { PLAY_STORE_APPS, DEVELOPER_PROFILE } from '@/data/portfolioData';

export default function PlayStoreApps() {
  return (
    <section id="apps" className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Verified Developer Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 text-xs font-mono font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>GOOGLE PLAY VERIFIED DEVELOPER</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Published Mobile Applications
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Native Android and Flutter mobile apps designed, developed, and published to thousands of global active users on the Google Play Store.
            </p>
          </motion.div>

          {/* Developer Console Direct Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <a
              href={DEVELOPER_PROFILE.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-slate-900 text-white font-semibold text-sm border border-emerald-500/40 hover:border-emerald-400 shadow-xl shadow-emerald-500/10 transition-all transform hover:-translate-y-0.5"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">View on Google Play</div>
                <div className="text-xs font-bold">Developer Profile ↗</div>
              </div>
            </a>
          </motion.div>
        </div>

        {/* Highlight Banner / Mobile Mockup Visual */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-white/95 dark:bg-zinc-950/80 rounded-3xl p-6 sm:p-10 mb-12 border border-slate-200 dark:border-emerald-500/20 overflow-hidden shadow-xl backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Production Mobile Engineering</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Crafted for Speed, Offline First & Native 60FPS UI
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every mobile application is built adhering to Google Material 3 guidelines, with memory-efficient architectures, robust background services, crash telemetry, and automated in-app updates.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-center">
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">4.8★</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">Avg Rating</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-center">
                  <div className="text-xl font-bold text-slate-900 dark:text-white font-mono">30K+</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">Total Installs</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-center">
                  <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400 font-mono">99.8%</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">Crash-Free</div>
                </div>
              </div>
            </div>

            {/* Right Image Graphic */}
            <div className="lg:col-span-6 relative aspect-video rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl bg-slate-100 dark:bg-zinc-900">
              <Image
                src="/images/mobile_apps.jpg"
                alt="Google Play Store Apps Showcase"
                fill
                unoptimized
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

          </div>
        </motion.div>

        {/* Apps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLAY_STORE_APPS.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/95 dark:bg-zinc-950/80 rounded-2xl p-6 flex flex-col justify-between border border-slate-200 dark:border-white/10 hover:border-emerald-500/50 transition-all shadow-md hover:shadow-xl backdrop-blur-xl"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/20 text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{app.rating}</span>
                  </div>
                </div>

                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {app.name}
                </h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mb-3">
                  {app.category} • {app.downloads} downloads
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {app.description}
                </p>

                {/* Features */}
                <div className="space-y-1.5 mb-5 bg-slate-50 dark:bg-white/[0.02] p-3 rounded-xl border border-slate-200 dark:border-white/5">
                  {app.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-3 border-t border-slate-200 dark:border-white/10">
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 dark:bg-white/5 dark:hover:bg-emerald-500/15 text-slate-800 dark:text-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-200 border border-slate-200 dark:border-emerald-500/20 text-xs font-semibold transition-colors shadow-sm"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Get on Google Play</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
