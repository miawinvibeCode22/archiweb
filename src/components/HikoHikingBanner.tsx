import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, Linkedin, X, Send, CheckCircle2 } from 'lucide-react';

export const HikoHikingBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const handleResetModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 300);
  };

  return (
    <section className="w-full bg-black py-12 px-4 sm:px-8 md:px-12 text-white overflow-hidden select-none relative">
      {/* Outer Curved Container Frame with plain black background */}
      <div className="relative w-full min-h-[580px] md:min-h-[640px] bg-black border border-white/20 rounded-[32px] p-6 sm:p-10 md:p-14 shadow-2xl flex flex-col justify-between">
        
        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-xl my-auto space-y-6 sm:space-y-8 py-6">
          
          {/* Avatar stack + Social proof label */}
          <div className="flex items-center space-x-3">
            <div className="flex -space-x-2 overflow-hidden shrink-0">
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-black object-cover"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Professional 1"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-black object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                alt="Professional 2"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-black object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                alt="Professional 3"
              />
              <img
                className="inline-block h-8 w-8 rounded-full ring-2 ring-black object-cover"
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                alt="Professional 4"
              />
            </div>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-snug">
              Trusted by 150+ people on LinkedIn and 10+ companies
            </p>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-outfit leading-[1.05]">
            Contact Me
          </h1>

          {/* Contact Details (Phone, Email, LinkedIn) */}
          <div className="space-y-2.5 text-xs sm:text-sm text-neutral-300 font-light max-w-md bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-md">
            <div className="flex items-center space-x-3 hover:text-white transition-colors">
              <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
              <a href="tel:+15552345678" className="hover:underline font-mono">
                +1 (555) 234-5678
              </a>
            </div>
            <div className="flex items-center space-x-3 hover:text-white transition-colors">
              <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
              <a href="mailto:sophia.architect@design.com" className="hover:underline font-mono">
                sophia.architect@design.com
              </a>
            </div>
            <div className="flex items-center space-x-3 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4 text-neutral-400 shrink-0" />
              <a
                href="https://linkedin.com/in/sophia-architect"
                target="_blank"
                rel="noreferrer"
                className="hover:underline font-mono"
              >
                linkedin.com/in/sophia-architect
              </a>
            </div>
          </div>

          {/* White Pill CTA Button: More Information */}
          <div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-neutral-200 transition-all duration-300 shadow-lg cursor-pointer"
            >
              <span>More information</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>

        </div>

        {/* Decorative corner accent */}
        <div className="w-full flex justify-end z-10 pt-4">
          <span className="text-[10px] font-mono tracking-widest text-neutral-600 uppercase">
            SOPHIA ARCHITECTURE // 06
          </span>
        </div>

      </div>

      {/* POPUP MODAL FORM FOR MORE INFORMATION / QUESTIONS */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
          <div className="relative w-full max-w-lg bg-neutral-950 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
            
            {/* Close Button */}
            <button
              onClick={handleResetModal}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <div>
                <h3 className="text-2xl font-bold font-outfit text-white mb-1">
                  Send an Inquiry
                </h3>
                <p className="text-xs text-neutral-400 mb-6">
                  Have a question or proposal for Sophia? Fill in your details below.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs text-neutral-300 font-medium mb-1">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-2.5 bg-neutral-900 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-300 font-medium mb-1">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-2.5 bg-neutral-900 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-300 font-medium mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Design Inquiry / Opportunity"
                      className="w-full px-4 py-2.5 bg-neutral-900 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-300 font-medium mb-1">
                      Question / Message <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your message or project inquiry here..."
                      className="w-full px-4 py-2.5 bg-neutral-900 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={handleResetModal}
                      className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      <span>Submit</span>
                      <Send className="w-3.5 h-3.5 text-black" />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-outfit text-white">
                  Message Sent Successfully
                </h3>
                <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{formData.name}</span>! Your inquiry has been sent to Sophia. She will get back to you shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleResetModal}
                    className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
