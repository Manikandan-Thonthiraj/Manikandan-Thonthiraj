import React, { useState } from 'react';
import { Mail, Globe, GitBranch, Send, Copy, Check, MessageSquare, ExternalLink, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('Discussion on Frontend Engineering & Angular');
  const [message, setMessage] = useState('Hi Manikandan, I came across your GitHub profile and open source projects...');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-medium text-xs tracking-wider uppercase mb-2">
            <Mail className="w-4 h-4" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            🤝 Connect with Manikandan
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Whether you want to discuss Angular architecture, collaborate on open source tools, or chat about frontend innovations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Quick Connect Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* LinkedIn Card */}
            <a
              id="contact-card-linkedin"
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between p-5 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    LinkedIn Profile
                  </h3>
                  <p className="text-xs text-slate-400">
                    manikandan-thonthiraj-49b80321a
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
            </a>

            {/* GitHub Card */}
            <a
              id="contact-card-github"
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between p-5 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-600 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                  <GitBranch className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                    GitHub Profile
                  </h3>
                  <p className="text-xs text-slate-400">
                    @Manikandan-Thonthiraj
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
            </a>

            {/* Email Card with Copy button */}
            <div 
              id="contact-card-email"
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-white">Direct Email</h3>
                    <p className="text-xs text-slate-300 font-mono">{PROFILE_DATA.email}</p>
                  </div>
                </div>
                <button
                  id="contact-copy-email-btn"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right: Quick Email Composer */}
          <div className="lg:col-span-7">
            <form 
              id="contact-message-form"
              onSubmit={handleSendMail}
              className="bg-slate-900 rounded-2xl border border-slate-800 p-6 md:p-8 shadow-xl space-y-4"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">Quick Email Launcher</h3>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Subject Line
                </label>
                <input
                  id="email-subject-input"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Subject..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Message Body
                </label>
                <textarea
                  id="email-body-input"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  placeholder="Your message..."
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-400">
                  Opens default email client with pre-filled content
                </span>
                <button
                  id="submit-email-btn"
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/25 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Email</span>
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
