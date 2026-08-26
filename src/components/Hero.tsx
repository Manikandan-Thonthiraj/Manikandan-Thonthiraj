import React, { useState } from 'react';
import { MapPin, Briefcase, Sparkles, Copy, Check, ArrowRight, GitBranch, Globe, ExternalLink, Code2 } from 'lucide-react';
import { PROFILE_DATA } from '../data';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-slate-800/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-indigo-600/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-sky-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Frontend Developer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                {PROFILE_DATA.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800">
                <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                {PROFILE_DATA.currentCompany}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Hi there, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-200">
                  {PROFILE_DATA.name}
                </span>{' '}
                <span className="inline-block animate-bounce">👋</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300">
                Crafting clean, scalable & performant web applications with Angular & modern TypeScript.
              </p>
            </div>

            {/* Bio Narrative */}
            <div className="space-y-2.5 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              <p>
                I'm a passionate Frontend Developer based in <strong className="text-slate-200 font-semibold">Madurai, India</strong>, currently building next-generation laboratory and enterprise solutions at <strong className="text-indigo-300 font-semibold">Agaram Solutions</strong>.
              </p>
              <p>
                I enjoy engineering reusable web components, creating open-source developer tooling like <span className="text-indigo-400 font-mono text-xs px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded">mysql-orm-lite</span> and <span className="text-indigo-400 font-mono text-xs px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded">ng-recharts</span>, and optimizing reactive architectures.
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-view-projects-btn"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5"
              >
                <span>Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-copy-email-btn"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-medium border border-slate-800 hover:border-slate-700 transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  id="hero-github-link"
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                  aria-label="GitHub"
                >
                  <GitBranch className="w-4 h-4" />
                </a>
                <a
                  id="hero-linkedin-link"
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Interactive Developer Card */}
          <div className="lg:col-span-5">
            <div 
              id="hero-dev-card"
              className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-2xl shadow-black/60 relative overflow-hidden group hover:border-slate-700 transition-all"
            >
              {/* Terminal Titlebar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs text-slate-400 font-mono ml-2">manikandan.profile.ts</span>
                </div>
                <Code2 className="w-4 h-4 text-slate-500" />
              </div>

              {/* Code preview representation */}
              <div className="font-mono text-xs space-y-1.5 leading-relaxed text-slate-300">
                <p><span className="text-indigo-400">const</span> <span className="text-sky-300">developer</span> = &#123;</p>
                <p className="pl-4"><span className="text-slate-400">name:</span> <span className="text-amber-300">'{PROFILE_DATA.name}'</span>,</p>
                <p className="pl-4"><span className="text-slate-400">role:</span> <span className="text-amber-300">'{PROFILE_DATA.title}'</span>,</p>
                <p className="pl-4"><span className="text-slate-400">company:</span> <span className="text-amber-300">'{PROFILE_DATA.currentCompany}'</span>,</p>
                <p className="pl-4"><span className="text-slate-400">location:</span> <span className="text-amber-300">'{PROFILE_DATA.location}'</span>,</p>
                <p className="pl-4"><span className="text-slate-400">pronouns:</span> <span className="text-amber-300">'{PROFILE_DATA.pronouns}'</span>,</p>
                <p className="pl-4">
                  <span className="text-slate-400">coreStack:</span> [
                  <span className="text-red-300">'Angular'</span>, 
                  <span className="text-blue-300">'TypeScript'</span>, 
                  <span className="text-pink-300">'RxJS'</span>, 
                  <span className="text-emerald-300">'Node.js'</span>
                  ],
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">openSource:</span> [
                  <span className="text-indigo-300">'mysql-orm-lite'</span>, 
                  <span className="text-indigo-300">'ng-recharts'</span>
                  ],
                </p>
                <p className="pl-4"><span className="text-slate-400">status:</span> <span className="text-emerald-400">'Building scalable web apps'</span></p>
                <p>&#125;;</p>
              </div>

              {/* Quick interactive badges */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-slate-300 font-medium">Ready for collaboration</span>
                </div>
                <button
                  id="hero-card-tips-btn"
                  onClick={() => onNavigate('tips-tricks')}
                  className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 text-xs"
                >
                  View Tips & Tricks →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
