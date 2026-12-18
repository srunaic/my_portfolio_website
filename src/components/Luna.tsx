import { motion } from 'framer-motion';
import { Sparkles, FileText, Image as ImageIcon, Lock, BookOpen, ShieldCheck, ExternalLink } from 'lucide-react';
import { LUNA_APP_URL } from '../data/links';

// Luna AGI emphasis — SAFE, public-facing only.
// No private source, no internal architecture, no marketing strategy,
// no links to private repositories, no admin URLs, no personal data.
// Content is document/image-description style.
// No product screenshots: the system UI and internal screens are intentionally
// not published here (patent-sensitive), only a portfolio-level introduction.

const LUNA_DOCS = [
    {
        icon: BookOpen,
        kicker: 'DOCUMENT',
        title: '공개 개요 (Overview)',
        body: 'Luna AGI는 공개 웹 앱으로 운영 중인 개인 AI 에이전트 프로젝트입니다. 이 페이지는 공개 가능한 수준의 소개만 담으며, 상세 내부 동작·구현·데이터는 공개하지 않습니다.',
    },
    {
        icon: FileText,
        kicker: 'DOCUMENT',
        title: '문서형 설명 (Docs-style)',
        body: '마케팅 전략이나 개발자 내부 자료 대신, 제품 소개·이용 안내·약관·공개 문서와 같은 문서형 설명으로 대체해 소개합니다.',
    },
    {
        icon: ImageIcon,
        kicker: 'IMAGE DESCRIPTION',
        title: '이미지 설명 (Caption)',
        body: '스크린샷·시안 대신 이미지의 설명 텍스트(대체 텍스트/캡션)로 대체합니다. 비공개 화면이나 내부 UI는 노출하지 않습니다.',
    },
    {
        icon: Lock,
        kicker: 'PRIVACY',
        title: '비공개 보호 (Private)',
        body: '비공개 저장소 링크, API 키, 비밀 정보, 내부 아키텍처, 학습/운영 데이터 등은 어떤 형태로도 공개하지 않습니다.',
    },
];

export const Luna = () => {
    return (
        <section id="luna" className="py-24 bg-bg-base border-t border-bg-accent/40 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-semibold mb-3 tracking-wider font-mono uppercase">
                        <Sparkles size={14} />
                        <span>02 · Flagship · Live Web App</span>
                    </div>
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-3">
                        Luna AGI
                    </h2>
                    <p className="text-text-muted font-sans text-sm md:text-base max-w-2xl leading-relaxed">
                        개인 AI 에이전트 <strong className="text-text-primary">Luna AGI</strong>를 포트폴리오의 중심으로 소개합니다.
                        현재 고객용 웹 앱이 <strong className="text-text-primary">공개 운영 중</strong>이며,
                        내부 소스 코드와 운영 데이터는 비공개입니다.
                    </p>
                </div>

                {/* Live banner + CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45 }}
                    className="mb-6 rounded-2xl border border-brand-accent/25 bg-bg-card p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center gap-5"
                >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-success-bg border border-success/25 text-success">
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-success animate-ping" />
                            <Sparkles size={17} />
                        </span>
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg border border-success/25 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-success">
                                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                                    Live
                                </span>
                                <h3 className="font-sans text-base font-bold text-text-primary">
                                    LUNA AGI 고객용 웹 앱
                                </h3>
                            </div>
                            <p className="text-[13px] text-text-muted leading-relaxed">
                                공개 웹 앱으로 운영 중 · 내부 소스/운영 데이터는 비공개
                                <span className="block sm:inline sm:ml-1 text-text-light">
                                    별도 설치 없이 브라우저에서 바로 사용할 수 있습니다.
                                </span>
                            </p>
                        </div>
                    </div>
                    <motion.a
                        href={LUNA_APP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-accent px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-accent-hover transition-colors"
                    >
                        <span>LUNA AGI 고객용 앱 열기</span>
                        <ExternalLink size={16} />
                    </motion.a>
                </motion.div>

                {/* Doc-style cards (Luna "editorial card" style) */}
                <div className="grid md:grid-cols-2 gap-5">
                    {LUNA_DOCS.map((doc, idx) => {
                        const Icon = doc.icon;
                        return (
                            <motion.div
                                key={doc.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 0.4, delay: idx * 0.08 }}
                                className="bg-bg-card border border-bg-accent rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-accent/50 transition-all"
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="p-1.5 bg-bg-base border border-bg-accent rounded-md text-brand-accent">
                                        <Icon size={15} />
                                    </span>
                                    <span className="text-[11px] text-brand-accent font-semibold tracking-wide font-mono uppercase">
                                        {doc.kicker}
                                    </span>
                                </div>
                                <h3 className="font-sans text-base font-bold text-text-primary mb-2">{doc.title}</h3>
                                <p className="text-text-muted text-[13px] leading-relaxed">{doc.body}</p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Safe note */}
                <div className="mt-8 flex items-start gap-3 rounded-xl border border-bg-accent bg-bg-card p-5 shadow-sm">
                    <span className="p-1.5 bg-brand-accent-light border border-brand-accent/20 rounded-md text-brand-accent flex-shrink-0">
                        <ShieldCheck size={16} />
                    </span>
                    <p className="text-text-muted text-[13px] leading-relaxed">
                        위 내용은 공개 가능한 설명용 문구이며, <strong className="text-text-primary">시스템 화면·내부 UI·운영 데이터는 게재하지 않습니다</strong>.
                        비공개 소스 코드, 내부 아키텍처, 마케팅 전략은 이 페이지에 포함하지 않습니다.
                    </p>
                </div>
            </div>
        </section>
    );
};
