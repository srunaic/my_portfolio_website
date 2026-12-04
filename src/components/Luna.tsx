import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Image as ImageIcon, Lock, BookOpen, ShieldCheck, X, ZoomIn } from 'lucide-react';

// Luna AGI emphasis — SAFE, public-facing only.
// No private source, no internal architecture, no marketing strategy,
// no links to private repositories. Content is document/image-description style.
const LUNA_IMAGES = [
    { src: 'luna-system.png', alt: 'Luna AGI 시스템 화면 1' },
    { src: 'luna-system-1.png', alt: 'Luna AGI 시스템 화면 2' },
    { src: 'luna-system-2.png', alt: 'Luna AGI 시스템 화면 3' },
    { src: 'luna-system-3.png', alt: 'Luna AGI 시스템 화면 4' },
    { src: 'luna-system-4.png', alt: 'Luna AGI 시스템 화면 5' },
    { src: 'luna-system-5.png', alt: 'Luna AGI 시스템 화면 6' },
];

const LUNA_DOCS = [
    {
        icon: BookOpen,
        kicker: 'DOCUMENT',
        title: '공개 개요 (Overview)',
        body: 'Luna AGI는 비공개로 운영 중인 개인 AI 에이전트 프로젝트입니다. 이 페이지는 공개 가능한 수준의 소개만 담으며, 상세 내부 동작·구현·데이터는 공개하지 않습니다.',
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
    const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

    return (
        <section id="luna" className="py-24 bg-bg-base border-t border-bg-accent/40 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-semibold mb-3 tracking-wider font-mono uppercase">
                        <Sparkles size={14} />
                        <span>02 · Flagship · Private</span>
                    </div>
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-3">
                        Luna AGI
                    </h2>
                    <p className="text-text-muted font-sans text-sm md:text-base max-w-2xl leading-relaxed">
                        비공개 운영 중인 개인 AI 에이전트 프로젝트를 포트폴리오의 중심으로 강조합니다.
                        이 공개 페이지에서는 <strong className="text-text-primary">마케팅 전략이나 개발 내부 내용을 공개하지 않고</strong>,
                        문서·이미지 설명 수준으로만 소개합니다.
                    </p>
                </div>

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

                {/* Luna AGI system images (user-provided screenshots) */}
                <div className="mt-12 rounded-2xl border border-bg-accent bg-bg-card shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-bg-accent">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="p-1.5 bg-brand-accent-light border border-brand-accent/20 rounded-md text-brand-accent">
                                <ImageIcon size={15} />
                            </span>
                            <span className="text-[11px] text-brand-accent font-semibold tracking-wide font-mono uppercase">
                                이런 시스템
                            </span>
                        </div>
                        <h3 className="font-sans text-lg font-bold text-text-primary mb-2">
                            Luna AGI 시스템 화면
                        </h3>
                        <p className="text-text-muted text-[13px] leading-relaxed mb-4">
                            위 이미지들은 포트폴리오 소유자가 승인해 공개 가능한 Luna AGI 시스템 스크린샷입니다.
                            실제 운영 화면·비공개 UI·데이터는 노출되지 않습니다.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 p-4 bg-[#F1F0EB]">
                        {LUNA_IMAGES.map((img, idx) => {
                            const fullSrc = `${import.meta.env.BASE_URL}${img.src}`;
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setLightboxImage({ src: fullSrc, alt: img.alt })}
                                    className="group relative rounded-lg border border-bg-accent/60 overflow-hidden shadow-sm bg-white text-left cursor-pointer hover:border-brand-accent/50 hover:shadow-md transition-all"
                                    aria-label={`원본 이미지 확인: ${img.alt}`}
                                >
                                    <img
                                        src={fullSrc}
                                        alt={img.alt}
                                        className="w-full h-[320px] object-contain bg-white"
                                        loading="lazy"
                                    />
                                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all">
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-text-primary text-xs font-semibold shadow-md border border-bg-accent">
                                            <ZoomIn size={14} />
                                            원본 확인
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <p className="px-6 pb-4 bg-[#F1F0EB] text-[11px] text-text-muted font-mono">
                        이미지를 클릭하면 원본을 크게 확인할 수 있습니다.
                    </p>
                </div>

                {/* Safe note */}
                <div className="mt-8 flex items-start gap-3 rounded-xl border border-bg-accent bg-bg-card p-5 shadow-sm">
                    <span className="p-1.5 bg-brand-accent-light border border-brand-accent/20 rounded-md text-brand-accent flex-shrink-0">
                        <ShieldCheck size={16} />
                    </span>
                    <p className="text-text-muted text-[13px] leading-relaxed">
                        위 내용은 공개 가능한 설명용 문구이며, <strong className="text-text-primary">실제 스크린샷·공개 문서·이미지는 소유자가 승인한 자료로만 교체</strong>됩니다.
                        비공개 소스 코드, 내부 아키텍처, 마케팅 전략, 운영 데이터는 이 페이지에 포함하지 않습니다.
                    </p>
                </div>
            </div>

            {/* Lightbox modal */}
            {lightboxImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
                    onClick={() => setLightboxImage(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxImage.alt}
                >
                    <button
                        type="button"
                        onClick={() => setLightboxImage(null)}
                        className="absolute top-4 right-4 z-[101] p-2 rounded-full bg-white/90 hover:bg-white text-text-primary shadow-md border border-bg-accent transition-all"
                        aria-label="닫기"
                    >
                        <X size={20} />
                    </button>
                    <div className="max-w-6xl max-h-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={lightboxImage.src}
                            alt={lightboxImage.alt}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg border border-white/20 shadow-2xl"
                        />
                        <p className="mt-3 text-white/90 text-sm font-mono text-center">{lightboxImage.alt} · 원본 이미지</p>
                    </div>
                </div>
            )}
        </section>
    );
};
