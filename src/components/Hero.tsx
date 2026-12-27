import { motion } from 'framer-motion';
import { ChevronDown, Activity, Layers, ArrowUpRight, Zap, ExternalLink, Sparkles, Youtube } from 'lucide-react';
import { LUNA_APP_URL, YOUTUBE_CHANNEL_URL } from '../data/links';

export const Hero = () => {
    const handleScrollDown = () => {
        document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="relative min-h-[92vh] py-20 md:py-28 flex items-center justify-center overflow-hidden bg-bg-base bg-grid-lines radial-glow">
            {/* Main Hero Container */}
            <div className="relative z-10 px-4 sm:px-6 max-w-6xl mx-auto text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full flex flex-col items-center"
                >
                    {/* Top Enterprise Badge */}
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-semibold uppercase tracking-wider font-mono mb-6 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
                        <span>ENGINEERING PORTFOLIO & R&D PLATFORM</span>
                    </div>

                    {/* LUNA AGI Live Banner */}
                    <motion.a
                        href={LUNA_APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                        whileHover={{ scale: 1.01 }}
                        className="group w-full max-w-3xl mb-8 flex items-center gap-3 sm:gap-4 rounded-2xl border border-brand-accent/25 bg-bg-card px-4 sm:px-5 py-3.5 shadow-sm hover:shadow-md hover:border-brand-accent/60 transition-all text-left"
                    >
                        <span className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-success-bg border border-success/25 text-success">
                            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-success animate-ping" />
                            <Sparkles size={16} />
                        </span>
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-success">
                                    Live
                                </span>
                                <span className="text-sm font-semibold text-text-primary">
                                    LUNA AGI 고객용 웹 앱 공개 운영 중
                                </span>
                            </div>
                            <p className="text-[13px] text-text-muted leading-snug mt-0.5 truncate">
                                개인 AI 에이전트 — 웹에서 바로 체험해 보세요
                            </p>
                        </div>
                        <span className="hidden sm:inline-flex items-center gap-1.5 flex-shrink-0 rounded-lg border border-brand-accent/25 bg-brand-accent-light px-3 py-1.5 text-brand-accent text-xs font-semibold group-hover:bg-brand-accent group-hover:text-white transition-colors">
                            바로 체험하기
                            <ExternalLink size={13} />
                        </span>
                        <ExternalLink size={16} className="sm:hidden flex-shrink-0 text-brand-accent" />
                    </motion.a>

                    {/* Main Headline */}
                    <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-bold mb-6 text-text-primary tracking-tight leading-[1.15] max-w-5xl">
                        NEXT-GEN VIRTUAL REALITY & <br className="hidden sm:inline" />
                        <span className="text-brand-accent">
                            DISTRIBUTED SERVER SYSTEMS
                        </span>
                    </h1>

                    {/* Developer Name & Subtitle */}
                    <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                        <span className="text-xl md:text-2xl font-bold text-text-primary font-sans">
                            Srunaic
                        </span>
                        <span className="text-text-muted/60 hidden sm:inline">|</span>
                        <span className="text-sm md:text-base font-mono text-brand-accent font-semibold px-3 py-1 bg-brand-accent-light rounded-lg border border-brand-accent/20">
                            Client Engine & Cloud Backend Engineer
                        </span>
                    </div>

                    {/* Mission / Philosophy Description */}
                    <p className="text-text-muted max-w-3xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
                        Building immersive virtual worlds with <strong>Unity 3D game clients & action QA</strong>, high-concurrency <strong>distributed backend servers</strong>, and intelligent <strong>AI agent automation systems</strong>—crafting next-generation software with solid architecture and engineering philosophy.
                    </p>

                    {/* Key Metrics Stats Dashboard (Impact KPIs) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl mb-10">
                        <div className="bg-bg-card border border-bg-accent rounded-2xl p-5 text-left flex flex-col justify-between hover:border-brand-accent/50 hover:shadow-md transition-all shadow-sm">
                            <div className="flex items-center justify-between text-brand-accent mb-2">
                                <span className="font-mono text-xs text-text-muted">Server Availability</span>
                                <Activity size={16} />
                            </div>
                            <div className="font-mono text-2xl md:text-3xl font-bold text-text-primary mb-1">
                                99.9%
                            </div>
                            <span className="text-[11px] text-text-muted font-sans">고가용성 분산 아키텍처</span>
                        </div>

                        <div className="bg-bg-card border border-bg-accent rounded-2xl p-5 text-left flex flex-col justify-between hover:border-brand-accent/50 hover:shadow-md transition-all shadow-sm">
                            <div className="flex items-center justify-between text-brand-accent mb-2">
                                <span className="font-mono text-xs text-text-muted">Graphics Latency</span>
                                <Zap size={16} />
                            </div>
                            <div className="font-mono text-2xl md:text-3xl font-bold text-text-primary mb-1">
                                60+ FPS
                            </div>
                            <span className="text-[11px] text-text-muted font-sans">실시간 렌더링 & 셰이더 최적화</span>
                        </div>

                        <div className="bg-bg-card border border-bg-accent rounded-2xl p-5 text-left flex flex-col justify-between hover:border-brand-accent/50 hover:shadow-md transition-all shadow-sm">
                            <div className="flex items-center justify-between text-brand-accent mb-2">
                                <span className="font-mono text-xs text-text-muted">R&D Initiatives</span>
                                <Layers size={16} />
                            </div>
                            <div className="font-mono text-2xl md:text-3xl font-bold text-text-primary mb-1">
                                12+ Active
                            </div>
                            <span className="text-[11px] text-text-muted font-sans">핵심 도메인 기술 프로젝트</span>
                        </div>
                    </div>

                    {/* CTA Actions */}
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-8 py-4 bg-brand-accent hover:bg-brand-accent-hover text-white rounded-xl font-semibold shadow-md transition-all inline-flex items-center gap-2 cursor-pointer border border-transparent text-sm md:text-base"
                        >
                            <span>프로젝트 포트폴리오 탐색</span>
                            <ArrowUpRight size={18} />
                        </motion.button>

                        <motion.a
                            href={LUNA_APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-7 py-4 bg-bg-card hover:bg-brand-accent-light text-brand-accent rounded-xl font-semibold border border-brand-accent/40 transition-all inline-flex items-center gap-2 cursor-pointer text-sm md:text-base"
                        >
                            <span>LUNA AGI 고객용 앱 열기</span>
                            <ExternalLink size={17} />
                        </motion.a>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-7 py-4 bg-bg-card/80 hover:bg-bg-card text-text-primary rounded-xl font-semibold border border-bg-accent/80 transition-all inline-flex items-center gap-2 cursor-pointer text-sm md:text-base"
                        >
                            <span>핵심 엔지니어링 도메인</span>
                        </motion.button>

                        <motion.a
                            href={YOUTUBE_CHANNEL_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-7 py-4 bg-bg-card/80 hover:bg-bg-card text-text-primary rounded-xl font-semibold border border-bg-accent/80 hover:border-[#FF0000]/50 transition-all inline-flex items-center gap-2 text-sm md:text-base"
                        >
                            <Youtube size={19} className="text-[#FF0000]" />
                            <span>유튜브 채널 보기</span>
                            <ArrowUpRight size={16} className="text-brand-accent" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                onClick={handleScrollDown}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 text-brand-accent/60 hover:text-brand-accent cursor-pointer transition-colors p-2 hidden md:block"
            >
                <ChevronDown size={28} />
            </motion.div>
        </section>
    );
};