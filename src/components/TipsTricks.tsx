import React, { useState } from 'react';
import { Lightbulb, Search, Copy, Check, Sparkles, BookOpen, Terminal } from 'lucide-react';
import { ANGULAR_TIPS } from '../data';
import { TipTrickItem } from '../types';

export const TipsTricks: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTip, setActiveTip] = useState<TipTrickItem>(ANGULAR_TIPS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Angular', 'RxJS', 'TypeScript', 'Performance'];

  const filteredTips = ANGULAR_TIPS.filter((tip) => {
    const matchesCategory = selectedCategory === 'All' || tip.category === selectedCategory;
    const matchesSearch =
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="tips-tricks" className="py-16 md:py-24 border-b border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-medium text-xs tracking-wider uppercase mb-2">
              <Lightbulb className="w-4 h-4" />
              <span>Knowledge Base & Patterns</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              💡 Angular & TypeScript Tips & Tricks
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Real-world patterns, micro-optimizations, and architectural techniques curated by Manikandan.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="tips-search-input"
              type="text"
              placeholder="Search tips, RxJS, Signals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`tip-category-btn-${cat.toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Viewer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Tips List */}
          <div className="lg:col-span-5 space-y-3">
            {filteredTips.map((tip) => {
              const isSelected = activeTip.id === tip.id;
              return (
                <div
                  key={tip.id}
                  id={`tip-item-${tip.id}`}
                  onClick={() => setActiveTip(tip)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all duration-150 ${
                    isSelected
                      ? 'bg-slate-900 border-indigo-500 shadow-md shadow-indigo-950/30'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {tip.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      #{tip.id}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-semibold text-slate-200 mb-1">
                    {tip.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {tip.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {tip.tags.map((t) => (
                      <span key={t} className="text-[10px] text-slate-500 bg-slate-800/60 px-1.5 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {filteredTips.length === 0 && (
              <div className="p-8 text-center bg-slate-900/40 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400">No tips matching your search query.</p>
              </div>
            )}
          </div>

          {/* Right: Active Tip Details & Code */}
          <div className="lg:col-span-7">
            <div 
              id="active-tip-details"
              className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-5 sticky top-24"
            >
              <div>
                <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase mb-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{activeTip.category} Insight</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {activeTip.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {activeTip.summary}
                </p>
              </div>

              {/* Code display */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs">
                  <span className="font-mono text-slate-400 text-[11px] flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    example.ts
                  </span>
                  <button
                    id={`copy-tip-code-${activeTip.id}`}
                    onClick={() => handleCopy(activeTip.id, activeTip.codeSnippet)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-[11px]"
                  >
                    {copiedId === activeTip.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === activeTip.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[300px]">
                  <code>{activeTip.codeSnippet}</code>
                </pre>
              </div>

              {/* Deep dive explanation */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <h4 className="text-xs font-semibold text-slate-200 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Why This Matters
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {activeTip.explanation}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs text-slate-500">
                <span>Contributed to <strong className="text-slate-400">angular-tips-and-tricks</strong></span>
                <a
                  href="https://github.com/Manikandan-Thonthiraj/angular-tips-and-tricks"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  View Repo →
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
