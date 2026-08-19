'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Mail, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DEVELOPER_PROFILE, EXPERIENCES, SKILL_CATEGORIES } from '@/data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleDownload = () => {
    triggerConfetti();
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${DEVELOPER_PROFILE.name} - Resume</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.5; color: #1e293b; max-width: 800px; margin: 40px auto; padding: 0 20px; }
            h1 { margin: 0; color: #0f172a; font-size: 28px; }
            .subtitle { color: #64748b; font-size: 16px; margin-bottom: 20px; }
            .contact { margin-bottom: 24px; font-size: 14px; color: #334155; }
            h2 { color: #4338ca; border-bottom: 2px solid #e2e8f0; padding-bottom: 4px; font-size: 18px; margin-top: 24px; }
            .item { margin-bottom: 16px; }
            .item-header { display: flex; justify-content: space-between; font-weight: bold; }
            .item-sub { color: #64748b; font-size: 14px; margin-bottom: 6px; }
            ul { margin: 6px 0; padding-left: 20px; font-size: 14px; }
            .skills-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
            .skill-pill { background: #f1f5f9; padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: 500; }
          </style>
        </head>
        <body>
          <h1>${DEVELOPER_PROFILE.name}</h1>
          <div class="subtitle">${DEVELOPER_PROFILE.title} (4+ Years Experience)</div>
          <div class="contact">
            Email: ${DEVELOPER_PROFILE.email} | Phone: ${DEVELOPER_PROFILE.phone} | GitHub: ${DEVELOPER_PROFILE.githubUrl} | LinkedIn: ${DEVELOPER_PROFILE.linkedinUrl}
          </div>
          <h2>PROFESSIONAL SUMMARY</h2>
          <p>${DEVELOPER_PROFILE.bioDetailed}</p>

          <h2>WORK EXPERIENCE</h2>
          ${EXPERIENCES.map(exp => `
            <div class="item">
              <div class="item-header"><span>${exp.role} — ${exp.company}</span> <span>${exp.period}</span></div>
              <div class="item-sub">${exp.location} | ${exp.type}</div>
              <ul>
                ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `).join('')}

          <h2>CORE TECHNICAL SKILLS</h2>
          ${SKILL_CATEGORIES.map(cat => `
            <div style="margin-bottom: 10px;">
              <strong>${cat.category}:</strong>
              <div class="skills-grid">
                ${cat.skills.map(s => `<span class="skill-pill">${s.name} (${s.level})</span>`).join('')}
              </div>
            </div>
          `).join('')}

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8 bg-white dark:bg-zinc-950 border border-slate-200 dark:border-purple-500/20 shadow-2xl text-slate-800 dark:text-slate-200"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{DEVELOPER_PROFILE.name} — Resume</h3>
                  <p className="text-xs text-purple-700 dark:text-purple-300 font-semibold">{DEVELOPER_PROFILE.title} • 4+ Years Experience</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300">
              {/* Executive Summary */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-purple-700 dark:text-purple-400 mb-2">Executive Summary</h4>
                <p className="leading-relaxed bg-slate-50 dark:bg-white/5 p-4 rounded-xl border border-slate-200 dark:border-white/5">
                  {DEVELOPER_PROFILE.bioDetailed}
                </p>
              </div>

              {/* Experience Highlights */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-purple-700 dark:text-purple-400 mb-3">Experience Overview</h4>
                <div className="space-y-3">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5">
                      <div className="flex justify-between items-start font-bold text-slate-900 dark:text-white">
                        <span>{exp.role}</span>
                        <span className="text-xs text-purple-700 dark:text-purple-300">{exp.period}</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">{exp.company} • {exp.type}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.slice(0, 6).map((tech) => (
                          <span key={tech} className="text-[11px] px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20 font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact direct */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`mailto:${DEVELOPER_PROFILE.email}`}
                  className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-purple-50 dark:bg-white/5 dark:hover:bg-purple-500/10 border border-slate-200 dark:border-white/5 transition-colors text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>{DEVELOPER_PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${DEVELOPER_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-purple-50 dark:bg-white/5 dark:hover:bg-purple-500/10 border border-slate-200 dark:border-white/5 transition-colors text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{DEVELOPER_PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 mt-8 pt-4 border-t border-slate-200 dark:border-white/10">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-purple-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Download className="w-4 h-4" />
                Print / Save Resume PDF
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
