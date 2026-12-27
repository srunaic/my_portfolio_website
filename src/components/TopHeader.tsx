import { Menu, X, ExternalLink, Youtube } from 'lucide-react';
import type { NavItem } from '../App';
import { LUNA_APP_URL, YOUTUBE_CHANNEL_URL } from '../data/links';

export const TopHeader = ({
  items,
  activeSection,
  scrollProgress,
  mobileMenuOpen,
  onToggleMobile,
}: {
  items: NavItem[];
  activeSection: string;
  scrollProgress: number;
  mobileMenuOpen: boolean;
  onToggleMobile: () => void;
}) => {
  const current = items.find((i) => i.id === activeSection) ?? items[0];

  return (
    <header
      id="top-header"
      className="sticky top-0 z-30 w-full h-16 bg-bg-card/95 backdrop-blur-md border-b border-bg-accent flex items-center justify-between px-4 sm:px-6 flex-shrink-0"
    >
      {/* Scroll progress */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-brand-accent transition-all duration-100"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="flex items-center gap-4 min-w-0">
        {/* Mobile menu button */}
        <button
          onClick={onToggleMobile}
          className="lg:hidden p-2 -ml-2 text-text-muted hover:text-text-primary focus:outline-none rounded-md hover:bg-bg-base"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[0.88rem] text-text-muted min-w-0">
          <span className="hidden sm:inline">Luna AGI</span>
          <span className="hidden sm:inline">/</span>
          <span className="text-text-primary font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
            {current.step} {current.label}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-md text-[#FF0000] hover:bg-bg-base transition-colors"
          aria-label="유튜브 채널 우리집 메이드 3인방 방문하기"
          title="YouTube · 우리집 메이드 3인방"
        >
          <Youtube size={20} />
        </a>
        <a
          href={LUNA_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1.5 text-white text-[0.78rem] font-semibold hover:bg-brand-accent-hover transition-colors"
          aria-label="LUNA AGI 고객용 앱 열기 (새 창)"
        >
          <span className="w-[6px] h-[6px] rounded-full bg-white/90" />
          <span className="whitespace-nowrap">LUNA AGI 체험</span>
          <ExternalLink size={12} className="opacity-80" />
        </a>
        <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bg-base border border-bg-accent text-text-muted text-[0.75rem] font-medium">
          <span className="w-[7px] h-[7px] rounded-full bg-success" />
          Portfolio
        </span>
      </div>
    </header>
  );
};
