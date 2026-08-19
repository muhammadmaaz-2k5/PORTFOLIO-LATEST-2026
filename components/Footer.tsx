'use client';

import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { LinkedInIcon, GitHubIcon, GooglePlayIcon } from '@/components/Icons';
import { DEVELOPER_PROFILE } from '@/data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-200 dark:border-white/5 relative bg-slate-50 dark:bg-zinc-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo and Info */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-purple-600 text-white font-bold text-sm">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-900 dark:text-white block">
                {DEVELOPER_PROFILE.name}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                {DEVELOPER_PROFILE.title} • 4+ Years Experience
              </span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 dark:text-slate-400 font-medium">
            <a href="#about" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Skills</a>
            <a href="#apps" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Apps</a>
            <a href="#contact" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Contact</a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:text-purple-600 dark:hover:text-white text-slate-600 dark:text-slate-400 transition-colors shadow-sm"
              aria-label="GitHub Profile"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:text-cyan-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-400 transition-colors shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={DEVELOPER_PROFILE.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:text-emerald-600 dark:hover:text-emerald-400 text-slate-600 dark:text-slate-400 transition-colors shadow-sm"
              aria-label="Play Store Developer Profile"
            >
              <GooglePlayIcon className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shadow-sm"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright & tech stack badge */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-slate-400 font-mono text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}. All rights reserved.
          </div>
          <div>
            Built with Next.js (App Router) • TypeScript • Tailwind CSS • Framer Motion
          </div>
        </div>
      </div>
    </footer>
  );
}
