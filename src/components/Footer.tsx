import React from 'react';
import { Terminal, Heart, ArrowUp } from 'lucide-react';
import { PROFILE_DATA } from '../data';

interface FooterProps {
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-200">{PROFILE_DATA.name}</p>
              <p className="text-[11px] text-slate-400">⭐️ From Manikandan-Thonthiraj GitHub Profile</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              id="footer-github"
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-slate-200 transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              id="footer-linkedin"
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-slate-200 transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              id="footer-email"
              href={`mailto:${PROFILE_DATA.email}`}
              className="hover:text-slate-200 transition-colors"
            >
              Email
            </a>
          </div>

          <button
            id="scroll-to-top-btn"
            onClick={onScrollToTop}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 transition-all text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-900 text-center text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Manikandan Thonthiraj. Crafted for web performance with React, TypeScript & Tailwind.</p>
        </div>
      </div>
    </footer>
  );
};
