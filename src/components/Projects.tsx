import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  GitBranch, 
  Code, 
  Sparkles, 
  Database, 
  BarChart3, 
  Lightbulb, 
  Play, 
  Check, 
  Copy, 
  ChevronRight,
  Terminal
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project>(FEATURED_PROJECTS[0]);
  const [copiedCode, setCopiedCode] = useState(false);

  // Interactive state for mysql-orm-lite demo
  const [ormTable, setOrmTable] = useState<'users' | 'orders' | 'products'>('users');
  const [ormStatus, setOrmStatus] = useState<'all' | 'active' | 'pending'>('active');
  const [ormLimit, setOrmLimit] = useState<number>(10);
  const [ormOrderBy, setOrmOrderBy] = useState<'created_at' | 'id' | 'rating'>('created_at');

  // Interactive state for ng-recharts demo
  const [chartType, setChartType] = useState<'bar' | 'line' | 'metric'>('bar');
  const sampleChartData = [
    { label: 'Q1', value: 68, tests: 142 },
    { label: 'Q2', value: 85, tests: 189 },
    { label: 'Q3', value: 94, tests: 230 },
    { label: 'Q4', value: 120, tests: 310 },
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const generateOrmSql = () => {
    let sql = `SELECT * FROM \`${ormTable}\``;
    if (ormStatus !== 'all') {
      sql += ` WHERE \`status\` = '${ormStatus}'`;
    }
    sql += ` ORDER BY \`${ormOrderBy}\` DESC LIMIT ${ormLimit};`;
    return sql;
  };

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-medium text-xs tracking-wider uppercase mb-2">
              <FolderGit2 className="w-4 h-4" />
              <span>Open Source & Repositories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              📌 Featured Open Source Projects
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Production libraries and architectural toolkits published on GitHub by Manikandan.
            </p>
          </div>

          <a
            id="all-repos-link"
            href="https://github.com/Manikandan-Thonthiraj?tab=repositories"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors self-start md:self-auto"
          >
            <span>View All Repositories on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Project Selector Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {FEATURED_PROJECTS.map((proj) => {
            const isSelected = selectedProject.id === proj.id;
            return (
              <div
                key={proj.id}
                id={`project-card-${proj.id}`}
                onClick={() => setSelectedProject(proj)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-200 border relative ${
                  isSelected
                    ? 'bg-slate-900 border-indigo-500 shadow-xl shadow-indigo-950/40 ring-1 ring-indigo-500/50 -translate-y-1'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-indigo-400 font-bold">
                    {proj.id === 'mysql-orm-lite' && <Database className="w-5 h-5" />}
                    {proj.id === 'ng-recharts' && <BarChart3 className="w-5 h-5" />}
                    {proj.id === 'angular-tips-and-tricks' && <Lightbulb className="w-5 h-5" />}
                  </div>
                  <a
                    id={`repo-ext-link-${proj.id}`}
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    title="View GitHub repository"
                  >
                    <GitBranch className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
                  <span>{proj.name}</span>
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tech.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[10px] font-medium bg-slate-800/80 text-slate-300 rounded border border-slate-700/60">
                      {t}
                    </span>
                  ))}
                  {proj.tech.length > 3 && (
                    <span className="px-1.5 py-0.5 text-[10px] text-slate-500 rounded">
                      +{proj.tech.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-800">
                  <span className={`text-[11px] font-medium ${isSelected ? 'text-indigo-400' : 'text-slate-500'}`}>
                    {isSelected ? '● Active View' : 'Click to inspect'}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-indigo-400 translate-x-1' : 'text-slate-600'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Dive Interactive Showcase for the Selected Project */}
        <div 
          id="project-interactive-showcase"
          className="bg-slate-900 rounded-2xl border border-slate-800 p-6 md:p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
                  Interactive Module Showcase
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {selectedProject.repoName}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {selectedProject.name}
              </h3>
              <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
                {selectedProject.longDescription}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start">
              <a
                id="selected-repo-btn"
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors"
              >
                <GitBranch className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>

          {/* Key Features & Architecture Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
            
            {/* Left column: Key features checklist */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Core Architectural Features
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Sandbox Simulator Container */}
              {selectedProject.id === 'mysql-orm-lite' && (
                <div id="orm-interactive-tool" className="mt-6 p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
                      <Play className="w-3 h-3 text-indigo-400" />
                      Live Query Builder Simulator
                    </span>
                    <span className="text-[10px] text-slate-400">Interactive</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">Target Table</label>
                      <select
                        id="orm-table-select"
                        value={ormTable}
                        onChange={(e) => setOrmTable(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                      >
                        <option value="users">users</option>
                        <option value="orders">orders</option>
                        <option value="products">products</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">Status Filter</label>
                      <select
                        id="orm-status-select"
                        value={ormStatus}
                        onChange={(e) => setOrmStatus(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                      >
                        <option value="all">All (no filter)</option>
                        <option value="active">status = 'active'</option>
                        <option value="pending">status = 'pending'</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-400 break-all">
                    <span className="text-slate-500 text-[10px] block mb-1 font-sans">Compiled SQL Output:</span>
                    {generateOrmSql()}
                  </div>
                </div>
              )}

              {selectedProject.id === 'ng-recharts' && (
                <div id="recharts-interactive-tool" className="mt-6 p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
                      <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
                      Reactive Chart Visualizer
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setChartType('bar')}
                        className={`px-2 py-0.5 rounded text-[10px] ${chartType === 'bar' ? 'bg-indigo-600 text-white' : 'text-slate-400 bg-slate-900'}`}
                      >
                        Bar
                      </button>
                      <button
                        onClick={() => setChartType('line')}
                        className={`px-2 py-0.5 rounded text-[10px] ${chartType === 'line' ? 'bg-indigo-600 text-white' : 'text-slate-400 bg-slate-900'}`}
                      >
                        Line
                      </button>
                    </div>
                  </div>

                  {/* SVG mini chart representation */}
                  <div className="h-32 flex items-end justify-between gap-3 pt-4 px-2 border-b border-slate-800">
                    {sampleChartData.map((item, idx) => {
                      const heightPercent = (item.value / 130) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                          <span className="text-[9px] text-slate-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.value}
                          </span>
                          {chartType === 'bar' ? (
                            <div 
                              className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-md transition-all duration-300"
                              style={{ height: `${heightPercent}%` }}
                            />
                          ) : (
                            <div className="w-full flex items-center justify-center relative">
                              <div 
                                className="w-2.5 h-2.5 rounded-full bg-sky-400 ring-4 ring-indigo-500/20"
                                style={{ marginBottom: `${heightPercent}px` }}
                              />
                            </div>
                          )}
                          <span className="text-[10px] text-slate-400 font-mono">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-slate-400 text-center">
                    Simulating Angular Reactive RxJS Stream binding with Recharts
                  </p>
                </div>
              )}

              {selectedProject.id === 'angular-tips-and-tricks' && (
                <div className="mt-6 p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Curated Tips Repository
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Over 20+ documented architectural patterns covering Angular 16-19 Signals, SSR Hydration, zoneless change detection, and RxJS state management.
                  </p>
                </div>
              )}

            </div>

            {/* Right column: Code Implementation Snippet */}
            <div className="lg:col-span-7">
              <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="font-mono text-slate-300">
                      {selectedProject.id === 'mysql-orm-lite' && 'usage.ts'}
                      {selectedProject.id === 'ng-recharts' && 'chart.component.ts'}
                      {selectedProject.id === 'angular-tips-and-tricks' && 'pattern.ts'}
                    </span>
                  </div>
                  <button
                    id="copy-code-snippet-btn"
                    onClick={() => handleCopyCode(selectedProject.codeSnippet || '')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-[11px]"
                  >
                    {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>

                <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[380px]">
                  <code>{selectedProject.codeSnippet}</code>
                </pre>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
