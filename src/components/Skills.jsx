import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function Skills() {
  const [selectedId, setSelectedId] = useState(SKILL_GROUPS[0].id);
  const activeGroup = SKILL_GROUPS.find((g) => g.id === selectedId) || SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-2 mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills Mapped to Real Builds
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
            Every skill listed below ties directly to a university build, lab environment, or deployment workflow.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Category Selector */}
          <div className="lg:col-span-4 space-y-2">
            {SKILL_GROUPS.map((group) => {
              const active = group.id === selectedId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedId(group.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-500/50'
                  }`}
                >
                  <div className="font-semibold text-sm">{group.label}</div>
                  <div
                    className={`text-xs mt-1 ${
                      active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {group.items.length} technologies
                  </div>
                </button>
              );
            })}
          </div>

          {/* Skill Cards */}
          <motion.div
            key={activeGroup.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {activeGroup.label}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-6">
              {activeGroup.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {activeGroup.items.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="px-2 py-0.5 rounded font-mono text-[11px] bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Applied in: <span className="text-slate-700 dark:text-slate-300">{skill.usedIn}</span>
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
