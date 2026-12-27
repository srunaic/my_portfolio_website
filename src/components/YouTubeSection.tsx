import { useState } from 'react';
import type { ComponentType, SyntheticEvent } from 'react';
import { motion } from 'framer-motion';
import {
    Youtube,
    Play,
    ExternalLink,
    Radio,
    Clapperboard,
    Music2,
    Gamepad2,
    ArrowUpRight,
} from 'lucide-react';
import {
    YOUTUBE_CHANNEL,
    YOUTUBE_FEATURED_VIDEO,
    YOUTUBE_VIDEOS,
    type YouTubeCategory,
} from '../data/youtube';

const CATEGORY_ICONS: Record<YouTubeCategory, ComponentType<{ size?: number }>> = {
    game: Gamepad2,
    music: Music2,
    live: Radio,
    shorts: Clapperboard,
};

const YOUTUBE_RED = '#FF0000';

// maxresdefault 썸네일이 없는 영상은 hqdefault로 대체
const handleThumbError = (videoId: string) => (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.dataset.fallback) return;
    img.dataset.fallback = '1';
    img.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
};

export const YouTubeSection = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const featured = YOUTUBE_FEATURED_VIDEO;
    const FeaturedIcon = CATEGORY_ICONS[featured.category];

    return (
        <section id="youtube" className="py-24 bg-bg-card/25 border-t border-bg-accent/40 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-mono font-semibold uppercase tracking-wider mb-3">
                        <Youtube size={14} className="text-[#FF0000]" />
                        <span>YOUTUBE · LIVE CHANNEL</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-3 break-keep">
                        유튜브 채널 <span className="text-brand-accent whitespace-nowrap">우리집 메이드 3인방</span>
                    </h2>
                    <p className="text-text-muted font-sans text-sm md:text-base max-w-2xl leading-relaxed break-keep">
                        직접 기획·제작·운영 중인 실제 유튜브 채널입니다. 게임 트레일러, AI 뮤직비디오, 2D 애니메이션 쇼츠,
                        라이브 방송까지 채널에서 바로 확인해 보세요.
                    </p>
                </div>

                {/* Featured Video + Channel Card */}
                <div className="grid lg:grid-cols-5 gap-6 mb-6">
                    {/* Featured Video (click-to-play lite embed) */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.45 }}
                        className="lg:col-span-3 bg-bg-card border border-bg-accent rounded-2xl overflow-hidden shadow-sm hover:border-brand-accent/50 hover:shadow-md transition-all flex flex-col"
                    >
                        <div className="relative aspect-video bg-[#1b1c19] overflow-hidden">
                            {isPlaying ? (
                                <iframe
                                    className="absolute inset-0 w-full h-full border-0"
                                    src={`https://www.youtube-nocookie.com/embed/${featured.id}?autoplay=1&rel=0`}
                                    title={featured.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setIsPlaying(true)}
                                    className="group absolute inset-0 w-full h-full cursor-pointer text-left"
                                    aria-label={`${featured.title} 영상 재생`}
                                >
                                    <img
                                        src={featured.thumbnail}
                                        alt={featured.title}
                                        loading="lazy"
                                        decoding="async"
                                        onError={handleThumbError(featured.id)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                    <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />

                                    {/* Top-left badge */}
                                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF0000] text-white text-[11px] font-mono font-semibold tracking-wide shadow-md">
                                        <Youtube size={13} />
                                        FEATURED · {featured.categoryLabel}
                                    </span>

                                    {/* Center play button */}
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-xl ring-4 ring-white/25 group-hover:scale-110 transition-transform duration-300">
                                            <Play size={30} fill="currentColor" className="ml-1" />
                                        </span>
                                    </span>

                                    {/* Bottom caption */}
                                    <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                                        <span className="text-white text-sm font-semibold line-clamp-1 drop-shadow">
                                            {featured.title}
                                        </span>
                                        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-text-primary text-[11px] font-semibold whitespace-nowrap shadow-sm">
                                            <Play size={11} fill="currentColor" className="text-[#FF0000]" />
                                            클릭해서 재생
                                        </span>
                                    </span>
                                </button>
                            )}
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-[11px] font-mono font-semibold">
                                    <FeaturedIcon size={12} />
                                    {featured.categoryLabel}
                                </span>
                                <span className="text-[11px] font-mono text-text-muted">{featured.date}</span>
                            </div>
                            <h3 className="font-sans text-lg md:text-xl font-bold text-text-primary leading-snug mb-2 break-keep">
                                {featured.title}
                            </h3>
                            <p className="text-text-muted text-[13px] leading-relaxed mb-5 flex-grow break-keep">
                                {featured.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href={featured.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-text-primary hover:bg-[#FF0000] text-white text-sm font-semibold transition-colors shadow-sm"
                                >
                                    <Youtube size={17} />
                                    <span>YouTube에서 보기</span>
                                    <ArrowUpRight size={15} />
                                </a>
                                <span className="text-[11px] font-mono text-text-muted">
                                    영상 · {featured.date}
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Channel Profile Card */}
                    <motion.aside
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="lg:col-span-2 bg-bg-card border border-bg-accent rounded-2xl p-6 md:p-7 shadow-sm hover:border-brand-accent/50 hover:shadow-md transition-all flex flex-col"
                    >
                        <div className="flex items-center gap-3.5 mb-5">
                            <div
                                className="w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-md shrink-0"
                                style={{ backgroundColor: YOUTUBE_RED }}
                            >
                                <Youtube size={30} />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#FF0000]">
                                    Official YouTube Channel
                                </div>
                                <h3 className="font-sans text-xl font-bold text-text-primary truncate">
                                    {YOUTUBE_CHANNEL.name}
                                </h3>
                                <div className="text-[11px] font-mono text-text-muted truncate">
                                    channel/{YOUTUBE_CHANNEL.channelId}
                                </div>
                            </div>
                        </div>

                        <p className="text-text-muted text-[13px] leading-relaxed mb-5 break-keep">
                            {YOUTUBE_CHANNEL.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                            {YOUTUBE_CHANNEL.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-[10px] px-2.5 py-1 bg-bg-base/90 text-text-muted rounded-md border border-bg-accent/60 font-mono"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        {/* Channel highlights */}
                        <ul className="flex flex-col gap-3 mb-6 pb-6 border-b border-bg-accent/50">
                            {[
                                { icon: Radio, label: '라이브 방송', value: '매일 11:00 ~ 22:00 자율 방송' },
                                { icon: Gamepad2, label: '게임 트레일러', value: '녹턴 시티 : 잊힌 종소리' },
                                { icon: Clapperboard, label: '쇼츠 · 뮤직비디오', value: '2D 애니메이션 · 100% 생성형 AI MV' },
                            ].map((item) => {
                                const ItemIcon = item.icon;
                                return (
                                    <li key={item.label} className="flex items-start gap-3">
                                        <span className="mt-0.5 p-1.5 bg-bg-base border border-bg-accent rounded-md text-brand-accent shrink-0">
                                            <ItemIcon size={14} />
                                        </span>
                                        <span className="leading-snug">
                                            <span className="block text-[11px] font-mono font-semibold text-text-muted">
                                                {item.label}
                                            </span>
                                            <span className="block text-[13px] font-semibold text-text-primary break-keep">
                                                {item.value}
                                            </span>
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-auto flex flex-col gap-2.5">
                            <a
                                href={YOUTUBE_CHANNEL.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full px-5 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-white rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all"
                            >
                                <Youtube size={18} />
                                <span>유튜브 채널 방문하기</span>
                                <ArrowUpRight size={16} />
                            </a>

                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { label: '영상', href: YOUTUBE_CHANNEL.videosUrl },
                                    { label: 'Shorts', href: YOUTUBE_CHANNEL.shortsUrl },
                                    { label: 'LIVE', href: YOUTUBE_CHANNEL.liveUrl },
                                ].map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3 py-2 rounded-lg bg-bg-base border border-bg-accent text-text-muted hover:text-[#FF0000] hover:border-[#FF0000]/40 text-xs font-mono font-semibold text-center transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.aside>
                </div>

                {/* Video Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {YOUTUBE_VIDEOS.map((video, idx) => {
                        const CategoryIcon = CATEGORY_ICONS[video.category];
                        return (
                            <motion.a
                                key={video.id}
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.4, delay: idx * 0.07 }}
                                className="bg-bg-card border border-bg-accent rounded-xl overflow-hidden shadow-sm hover:border-brand-accent/50 hover:shadow-md transition-all group flex flex-col"
                            >
                                {/* Thumbnail */}
                                <div className="relative aspect-video overflow-hidden bg-[#1b1c19]">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        loading="lazy"
                                        decoding="async"
                                        onError={handleThumbError(video.id)}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                                    {/* Category badge */}
                                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-card/95 text-text-primary text-[10px] font-mono font-semibold shadow-sm">
                                        <CategoryIcon size={12} />
                                        {video.categoryLabel}
                                    </span>

                                    {/* Center play icon */}
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span
                                            className="w-11 h-11 rounded-full bg-white/95 text-[#FF0000] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
                                        >
                                            <Play size={18} fill="currentColor" className="ml-0.5" />
                                        </span>
                                    </span>

                                    {/* External link hint */}
                                    <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-bg-card/90 text-text-muted group-hover:text-brand-accent border border-bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ExternalLink size={14} />
                                    </span>
                                </div>

                                {/* Meta */}
                                <div className="p-4 flex flex-col flex-grow">
                                    <div className="flex items-center gap-2 text-[11px] font-mono text-text-muted mb-2">
                                        <span className="text-brand-accent font-semibold">{video.categoryLabel}</span>
                                        <span>·</span>
                                        <span>{video.date}</span>
                                    </div>
                                    <h3 className="font-sans text-sm font-bold text-text-primary leading-snug mb-2 group-hover:text-brand-accent transition-colors line-clamp-2 break-keep">
                                        {video.title}
                                    </h3>
                                    <p className="text-text-muted text-[12px] leading-relaxed line-clamp-3 break-keep">
                                        {video.description}
                                    </p>
                                </div>
                            </motion.a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
