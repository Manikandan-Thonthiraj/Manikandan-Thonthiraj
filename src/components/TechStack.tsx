import React, { useState } from 'react';
import { Layers, CheckCircle2, Cpu, Wrench, Globe } from 'lucide-react';
import { TECH_STACK } from '../data';

export const TechStack: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'tools'>('all');

  const filteredItems = TECH_STACK.filter(
    (item) => filter === 'all' || item.category === filter
  );

  return (
    <section id="tech-stack" className="py-16 md:py-20 border-b border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-medium text-xs tracking-wider uppercase mb-2">
              <Layers className="w-4 h-4" />
              <span>Core Competencies</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              🛠️ Tech Stack & Technologies
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Specialized in scalable frontend architectures, reactive pipelines, and modern web tooling.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 self-start md:self-auto">
            <button
              id="tech-filter-all"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Tech ({TECH_STACK.length})
            </button>
            <button
              id="tech-filter-frontend"
              onClick={() => setFilter('frontend')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === 'frontend'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Frontend
            </button>
            <button
              id="tech-filter-backend"
              onClick={() => setFilter('backend')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === 'backend'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Backend
            </button>
            <button
              id="tech-filter-tools"
              onClick={() => setFilter('tools')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === 'tools'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tools
            </button>
          </div>
        </div>

        {/* Grid of tech cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((tech, idx) => (
            <div
              key={tech.name}
              id={`tech-card-${idx}`}
              className="bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 group"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`px-2.5 py-1 rounded-lg border text-xs font-semibold ${tech.badgeColor}`}>
                    {tech.name}
                  </div>
                </div>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {tech.level}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed min-h-[36px]">
                {tech.description}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {tech.experience}
                </span>
                <span className="capitalize text-slate-500 font-mono text-[10px]">
                  {tech.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Tech Highlights summary from README */}
        <div 
          id="tech-readme-badges"
          className="mt-8 p-5 bg-slate-900/40 rounded-xl border border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-indigo-400" />
            <div>
              <h4 className="text-xs font-semibold text-slate-200">Production-Ready Modern Stack</h4>
              <p className="text-xs text-slate-400">Directly mapped from GitHub Profile README tech badges.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 text-[11px] font-medium bg-red-950/60 text-red-300 border border-red-800/50 rounded">Angular</span>
            <span className="px-2 py-0.5 text-[11px] font-medium bg-blue-950/60 text-blue-300 border border-blue-800/50 rounded">TypeScript</span>
            <span className="px-2 py-0.5 text-[11px] font-medium bg-pink-950/60 text-pink-300 border border-pink-800/50 rounded">RxJS</span>
            <span className="px-2 py-0.5 text-[11px] font-medium bg-emerald-950/60 text-emerald-300 border border-emerald-800/50 rounded">Node.js</span>
            <span className="px-2 py-0.5 text-[11px] font-medium bg-orange-950/60 text-orange-300 border border-orange-800/50 rounded">HTML5/CSS3</span>
          </div>
        </div>

      </div>
    </section>
  );
};
