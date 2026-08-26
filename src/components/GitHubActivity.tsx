import React, { useState } from 'react';
import { Activity, Star, GitFork, Eye, ExternalLink, GitBranch, Flame, GitCommit, Code2 } from 'lucide-react';
import { PROFILE_DATA } from '../data';

export const GitHubActivity: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'widgets' | 'languages'>('widgets');

  const topLanguages = [
    { name: 'TypeScript', percentage: 64.2, color: '#3178c6' },
    { name: 'JavaScript / HTML / SCSS', percentage: 22.8, color: '#f7df1e' },
    { name: 'Angular / RxJS', percentage: 9.5, color: '#dd0031' },
    { name: 'Other', percentage: 3.5, color: '#64748b' },
  ];

  return (
    <section id="stats" className="py-16 md:py-24 border-b border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-medium text-xs tracking-wider uppercase mb-2">
              <Activity className="w-4 h-4" />
              <span>Metrics & Insights</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              📊 GitHub Activity & Stats
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Live statistics and language distributions for <span className="text-indigo-300 font-mono">@Manikandan-Thonthiraj</span>.
            </p>
          </div>

          <a
            id="github-profile-stats-link"
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 hover:border-slate-700 transition-colors self-start md:self-auto"
          >
            <GitBranch className="w-4 h-4" />
            <span>Visit @Manikandan-Thonthiraj</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* GitHub Stats Card */}
          <div 
            id="github-stats-card"
            className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">GitHub Contribution Metrics</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">tokyonight theme</span>
            </div>

            {/* GitHub Readme Stats SVG Badge from original README with fallback container */}
            <div className="my-auto flex items-center justify-center p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 overflow-hidden">
              <img
                id="github-readme-stats-img"
                src="https://github-readme-stats.vercel.app/api?username=Manikandan-Thonthiraj&show_icons=true&theme=tokyonight&hide_border=true"
                alt="Manikandan's GitHub Stats"
                className="w-full max-w-md h-auto rounded object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Open Source Contributor</span>
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="text-indigo-400 hover:text-indigo-300 font-medium"
              >
                View Contributions →
              </a>
            </div>
          </div>

          {/* Top Languages Card */}
          <div 
            id="github-langs-card"
            className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">Top Languages & Technologies</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">tokyonight theme</span>
            </div>

            {/* Language stats image from original README */}
            <div className="my-auto flex flex-col items-center justify-center p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 overflow-hidden">
              <img
                id="github-top-langs-img"
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=Manikandan-Thonthiraj&layout=compact&theme=tokyonight&hide_border=true"
                alt="Top Languages"
                className="w-full max-w-md h-auto rounded object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Custom Interactive language breakdown bars */}
            <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
              <div className="flex h-2 rounded-full overflow-hidden bg-slate-800">
                {topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 pt-1">
                {topLanguages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="text-slate-300 font-medium">{lang.name}</span>
                    <span className="text-slate-500 font-mono text-[10px]">({lang.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
