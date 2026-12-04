import React from 'react';
import { Mail, Phone, MapPin, Github, Instagram, Send, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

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
                    전화 부재중 일시 메일 남겨주시기 바랍니다.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="flex flex-col items-center p-6 bg-bg-card rounded-2xl border border-bg-accent shadow-sm hover:border-brand-accent/50 hover:shadow-md transition-all group">
                        <div className="p-3 bg-brand-accent-light rounded-xl text-brand-accent mb-4 group-hover:scale-110 transition-transform border border-brand-accent/20">
                            <Mail size={24} />
                        </div>
                        <h3 className="font-sans text-base font-bold text-text-primary mb-1">이메일 (Email)</h3>
                        <a href="mailto:victoryka123@naver.com" className="text-text-muted hover:text-brand-accent transition-colors text-sm font-mono font-medium">
                            victoryka123@naver.com
                        </a>
                    </div>

                    <div className="flex flex-col items-center p-6 bg-bg-card rounded-2xl border border-bg-accent shadow-sm hover:border-brand-accent/50 hover:shadow-md transition-all group">
                        <div className="p-3 bg-brand-accent-light rounded-xl text-brand-accent mb-4 group-hover:scale-110 transition-transform border border-brand-accent/20">
                            <Phone size={24} />
                        </div>
                        <h3 className="font-sans text-base font-bold text-text-primary mb-1">연락처 (Phone)</h3>
                        <p className="text-text-muted text-sm font-mono font-medium">010-5177-1243</p>
                    </div>

                    <div className="flex flex-col items-center p-6 bg-bg-card rounded-2xl border border-bg-accent shadow-sm hover:border-brand-accent/50 hover:shadow-md transition-all group">
                        <div className="p-3 bg-brand-accent-light rounded-xl text-brand-accent mb-4 group-hover:scale-110 transition-transform border border-brand-accent/20">
                            <MapPin size={24} />
                        </div>
                        <h3 className="font-sans text-base font-bold text-text-primary mb-1">근무지 (Location)</h3>
                        <p className="text-text-muted text-sm font-medium">대구광역시 (Daegu, Korea)</p>
                    </div>
                </div>

                <div className="flex justify-center gap-4 mb-16">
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
                        <span>SEONGHYO CHOI — R&D TECH STUDIO</span>
                    </div>
                    <div>
                        © 2026 All Rights Reserved. Built with React & TypeScript.
                    </div>
                </footer>
            </div>
        </section>
    );
};