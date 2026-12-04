import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Server, Brain, ShieldCheck, Cpu } from 'lucide-react';

const divisions = [
    {
        id: 'client',
        step: '01',
        title: 'Game Client & 3D Graphics',
        subtitle: '몰입형 게임 클라이언트 및 그래픽스 엔진',
        desc: 'Unity 3D 기반 액션 게임 클라이언트, 타격감 및 콤보 메커니즘 튜닝, 셰이더 및 드로우콜 최적화, 컴포넌트 기반 오브젝트 아키텍처 및 액션 검증 솔루션 구축.',
        icon: Gamepad2,
        badge: 'ACTION CLIENT & QA',
        metrics: '60+ FPS Realtime',
        techs: ['Unity 3D', 'C#', 'Combat QA', 'HLSL', '3D Max/Blender'],
        accentGradient: 'from-brand-accent/5 to-transparent',
        borderGlow: 'hover:border-brand-accent/50 hover:shadow-md',
        color: 'text-brand-accent',
        bgPill: 'bg-brand-accent-light border-brand-accent/20 text-brand-accent'
    },
    {
        id: 'server',
        step: '02',
        title: 'Distributed Game Server Architecture',
        subtitle: '대규모 분산 서버 및 실시간 데이터 동기화',
        desc: 'Django REST Framework 및 실시간 소켓 기반 게임 서버 구축. 사용자 인증, 클라이언트 간 데이터 무결성 동기화, RESTful API 최적화 및 MySQL/MSSQL DB 설계.',
        icon: Server,
        badge: 'BACKEND & CLOUD',
        metrics: '99.9% High Availability',
        techs: ['Python', 'Django REST', 'MySQL / MSSQL', 'RESTful API', 'Docker'],
        accentGradient: 'from-brand-accent/5 to-transparent',
        borderGlow: 'hover:border-brand-accent/50 hover:shadow-md',
        color: 'text-brand-accent',
        bgPill: 'bg-brand-accent-light border-brand-accent/20 text-brand-accent'
    },
    {
        id: 'ai-iot',
        step: '03',
        title: 'AI Agent & Automation',
        subtitle: '지능형 AI 에이전트 및 워크플로우 자동화',
        desc: 'LangChain & LLM 기반 AI 에이전트 어시스턴트, 자연어 시스템 제어 및 업무 자동화 시스템.',
        icon: Brain,
        badge: 'AI & AUTOMATION',
        metrics: 'Intelligent Automation',
        techs: ['LangChain / LLM', 'AI Agent', 'Automation', 'Workflow'],
        accentGradient: 'from-brand-accent/5 to-transparent',
        borderGlow: 'hover:border-brand-accent/50 hover:shadow-md',
        color: 'text-brand-accent',
        bgPill: 'bg-brand-accent-light border-brand-accent/20 text-brand-accent'
    }
];

export const CoreDivisions: React.FC = () => {
    return (
        <section id="divisions" className="py-24 bg-bg-base/60 border-t border-bg-accent/40 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-semibold mb-3 tracking-wider font-mono uppercase">
                        <Cpu size={14} />
                        <span>CORE ENGINEERING DIVISIONS</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary tracking-tight mb-4">
                        핵심 엔지니어링 도메인
                    </h2>
                    <p className="text-text-muted font-sans text-sm md:text-base max-w-2xl leading-relaxed">
                        게임 클라이언트 엔진부터 대규모 분산 서버 아키텍처, 지능형 AI 에이전트까지 체계적인 풀스택 개발 파이프라인을 구축합니다.
                    </p>
                </div>

                {/* Division Cards */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {divisions.map((div, index) => {
                        const IconComponent = div.icon;
                        return (
                            <motion.div
                                key={div.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className={`group relative bg-bg-card border border-bg-accent rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-all duration-300 ${div.borderGlow}`}
                            >
                                {/* Card Top Glow Gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-b ${div.accentGradient} rounded-2xl opacity-60 pointer-events-none`} />

                                <div className="relative z-10">
                                    {/* Header & Step Number */}
                                    <div className="flex items-center justify-between mb-6">
                                        <div className={`p-3.5 rounded-xl bg-bg-base border border-bg-accent/80 ${div.color} shadow-sm group-hover:scale-105 transition-transform`}>
                                            <IconComponent size={26} />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${div.bgPill}`}>
                                                {div.badge}
                                            </span>
                                            <span className="font-mono text-xl font-bold text-text-muted/40">
                                                {div.step}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Titles */}
                                    <h3 className="font-sans text-xl font-bold text-text-primary mb-2 group-hover:text-brand-accent transition-colors">
                                        {div.title}
                                    </h3>
                                    <p className={`text-xs font-semibold mb-4 tracking-wide ${div.color}`}>
                                        {div.subtitle}
                                    </p>

                                    {/* Description */}
                                    <p className="text-text-muted text-[13px] leading-relaxed mb-6">
                                        {div.desc}
                                    </p>
                                </div>

                                {/* Bottom Tech Stack & Metrics */}
                                <div className="relative z-10 pt-6 border-t border-bg-accent/40 mt-auto">
                                    <div className="flex items-center justify-between mb-3 text-xs">
                                        <span className="font-mono text-text-muted text-[11px]">Key Metric</span>
                                        <span className="font-mono font-bold text-success flex items-center gap-1">
                                            <ShieldCheck size={13} /> {div.metrics}
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {div.techs.map((tech, i) => (
                                            <span key={i} className="text-[10px] px-2 py-0.5 bg-bg-base/80 text-text-muted rounded border border-bg-accent/50 font-mono">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};