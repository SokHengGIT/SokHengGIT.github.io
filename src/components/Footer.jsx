import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite, Tailwind CSS
          &amp; Framer Motion.
        </p>
        <a href="#top" className="font-mono hover:text-indigo-500 transition-colors">
          back-to-top &uarr;
        </a>
      </div>
    </footer>
  );
}
