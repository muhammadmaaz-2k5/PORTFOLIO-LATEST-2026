'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, Star, Award } from 'lucide-react';
import { TESTIMONIALS } from '@/data/portfolioData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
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
            <Award className="w-3.5 h-3.5" />
            <span>CLIENT REPUTATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Verified Client Testimonials
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Direct feedback from international founders, tech leads, and product teams on Upwork and Fiverr.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/95 dark:bg-zinc-950/80 rounded-3xl p-7 flex flex-col justify-between border border-slate-200 dark:border-white/10 hover:border-purple-500/50 transition-all shadow-xl backdrop-blur-xl"
            >
              <div>
                {/* Platform Badge & Stars */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20">
                    {item.platform} Verified
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic">
                  "{item.feedback}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.clientName}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {item.clientTitle}
                  </p>
                  <p className="text-[11px] text-purple-700 dark:text-purple-400 font-mono font-semibold mt-0.5">
                    {item.project} • {item.country}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                  <MessageSquareQuote className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
