import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

function TimelineColumn({ title, icon: Icon, items }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2.5">
        <span className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </span>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
      </div>

      <div className="space-y-4 border-l-2 border-slate-200 dark:border-slate-800 pl-5 ml-4">
        {items.map((item, idx) => (
          <motion.div
            key={`${item.title}-${idx}`}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5"
          >
            <span className="w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-slate-50 dark:ring-slate-950 absolute -left-[27px] top-6" />
            <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
              {item.period}
            </span>
            <h4 className="font-bold text-slate-900 dark:text-white mt-1">{item.title}</h4>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              {item.org}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section id="background" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-2 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education, Training &amp; Experience
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <TimelineColumn title="Education & Certifications" icon={GraduationCap} items={EDUCATION} />
          <TimelineColumn title="Work Experience" icon={Briefcase} items={EXPERIENCE} />
        </div>
      </div>
    </section>
  );
}
