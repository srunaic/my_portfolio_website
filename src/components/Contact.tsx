import React from 'react';
import { Github, Instagram, Youtube, Send, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { YOUTUBE_CHANNEL_URL } from '../data/links';

export const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-24 bg-bg-card/30 border-t border-bg-accent/40 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                    <Send size={13} />
                    <span>GET IN TOUCH</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-text-primary tracking-tight">
                    인터뷰 문의
                </h2>

                <p className="text-text-muted mb-12 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
                    인터뷰 및 협업 문의는 아래 GitHub 프로필을 통해 연락해 주시기 바랍니다.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {/* Official YouTube channel */}
                    <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-[#FF0000] hover:bg-[#CC0000] text-white rounded-xl border border-transparent transition-all flex items-center gap-2.5 font-mono text-sm shadow-sm"
                        aria-label="Visit YouTube channel 우리집 메이드 3인방"
                    >
                        <Youtube size={18} />
                        <span>YouTube</span>
                        <ArrowUpRight size={14} />
                    </a>

                    <a
                        href="https://github.com/srunaic"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-bg-card hover:bg-brand-accent-light text-text-primary rounded-xl border border-bg-accent hover:border-brand-accent/40 transition-all flex items-center gap-2.5 font-mono text-sm shadow-sm"
                        aria-label="Visit srunaic's GitHub profile"
                    >
                        <Github size={18} />
                        <span>GitHub @srunaic</span>
                        <ArrowUpRight size={14} className="text-brand-accent" />
                    </a>

                    {/* Social links */}
                    <a
                        href="https://www.instagram.com/p/DggjA4oj3_I/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-bg-card hover:bg-brand-accent-light text-text-primary rounded-xl border border-bg-accent hover:border-brand-accent/40 transition-all flex items-center gap-2.5 font-mono text-sm shadow-sm"
                        aria-label="Visit Instagram post"
                    >
                        <Instagram size={18} />
                        <span>Instagram</span>
                        <ArrowUpRight size={14} className="text-brand-accent" />
                    </a>

                    <a
                        href="https://www.threads.com/@sruanic"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-bg-card hover:bg-brand-accent-light text-text-primary rounded-xl border border-bg-accent hover:border-brand-accent/40 transition-all flex items-center gap-2.5 font-mono text-sm shadow-sm"
                        aria-label="Visit Threads profile"
                    >
                        <span className="text-brand-accent font-bold">@sruanic</span>
                        <span>Threads</span>
                        <ArrowUpRight size={14} className="text-brand-accent" />
                    </a>

                    <a
                        href="https://lunatrip123.blogspot.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-bg-card hover:bg-brand-accent-light text-text-primary rounded-xl border border-bg-accent hover:border-brand-accent/40 transition-all flex items-center gap-2.5 font-mono text-sm shadow-sm"
                        aria-label="Visit Blogspot blog"
                    >
                        <span className="text-brand-accent font-bold">lunatrip123</span>
                        <span>Blogspot</span>
                        <ArrowUpRight size={14} className="text-brand-accent" />
                    </a>
                </div>

                {/* Corporate Footer */}
                <footer className="pt-8 border-t border-bg-accent/40 flex flex-col sm:flex-row items-center justify-between text-text-muted text-xs font-mono gap-4">
                    <div className="flex items-center gap-2.5">
                        <BrandLogo size={20} />
                        <span>SRUNAIC — R&D TECH STUDIO</span>
                    </div>
                    <div>
                        © 2026 All Rights Reserved. Built with React & TypeScript.
                    </div>
                </footer>
            </div>
        </section>
    );
};
