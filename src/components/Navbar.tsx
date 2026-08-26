import React from 'react';
import { Terminal, GitBranch, Share2, Mail, ExternalLink } from 'lucide-react';
import { PROFILE_DATA } from '../data';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'tech-stack', label: 'Tech Stack' },
    { id: 'projects', label: 'Projects' },
    { id: 'tips-tricks', label: 'Tips & Tricks' },
    { id: 'stats', label: 'GitHub Stats' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left Branding */}
        <div 
          id="brand-logo" 
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-100 text-sm tracking-tight group-hover:text-indigo-400 transition-colors">
                Manikandan T.
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse"></span>
                Active
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Frontend Developer • Agaram Solutions</p>
          </div>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-full border border-slate-800">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Social Actions */}
        <div className="flex items-center gap-2">
          <a
            id="nav-github-link"
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-slate-700 transition-all"
            aria-label="GitHub Profile"
            title="View GitHub Profile"
          >
            <GitBranch className="w-4 h-4" />
          </a>
          <a
            id="nav-linkedin-link"
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-slate-700 transition-all"
            aria-label="LinkedIn Profile"
            title="View LinkedIn Profile"
          >
            <Share2 className="w-4 h-4" />
          </a>
          <button
            id="nav-contact-btn"
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors shadow-sm shadow-indigo-600/20"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Connect</span>
          </button>
        </div>
      </div>
    </header>
  );
};
