import type { ComponentType } from 'react';
import { Gamepad2, Sparkles, Layers, Cpu, Terminal, LayoutGrid, Youtube, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { NavItem } from '../App';

const ICONS: Record<string, ComponentType<{ size?: number }>> = {
  hero: LayoutGrid,
  luna: Sparkles,
  divisions: Layers,
  skills: Terminal,
  projects: Gamepad2,
  youtube: Youtube,
  contact: Mail,
};

const GROUP_LABEL = 'Portfolio';

const handleNavClick = (id: string, onClose: () => void) => {
  onClose();
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: 'smooth' });
};

export const Sidebar = ({
  items,
  activeSection,
  mobileMenuOpen,
  onClose,
}: {
  items: NavItem[];
  activeSection: string;
  mobileMenuOpen: boolean;
  onClose: () => void;
}) => {
  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-[#252722]/40 backdrop-blur-sm transition-opacity lg:hidden ${
          mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-60 shrink-0 bg-bg-card border-r border-bg-accent flex flex-col transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar header / brand */}
        <div className="h-16 px-5 flex items-center gap-3 border-b border-bg-accent flex-shrink-0">
          <BrandLogo size={36} />
          <div className="flex flex-col overflow-hidden">
            <div className="text-[0.95rem] font-bold tracking-tight text-text-primary leading-tight whitespace-nowrap">
              Luna AGI
            </div>
            <div className="text-[0.7rem] text-text-muted font-medium whitespace-nowrap">
              Private · Portfolio
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar-menu flex-1 p-3 overflow-y-auto flex flex-col gap-1">
          <div className="text-[0.68rem] font-semibold text-text-light uppercase tracking-[0.05em] px-2.5 pt-3 pb-1">
            {GROUP_LABEL}
          </div>

          {items.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = ICONS[item.id] ?? Cpu;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, onClose)}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[0.88rem] font-medium text-left transition-colors duration-150 cursor-pointer w-full ${
                  isActive
                    ? 'bg-bg-base text-text-primary font-semibold'
                    : 'text-text-muted hover:bg-bg-base hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-[2px] bg-brand-accent" />
                )}
                <span className="w-[18px] h-[18px] flex items-center justify-center flex-shrink-0">
                  <Icon size={18} />
                </span>
                <span className="flex-1 truncate">{item.label}</span>
                <span
                  className={`text-[0.68rem] font-mono px-1.5 py-0.5 rounded-full border ${
                    isActive
                      ? 'bg-brand-accent/15 text-brand-accent border-transparent'
                      : 'bg-bg-base text-text-muted border-bg-accent'
                  }`}
                >
                  {item.step}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3.5 border-t border-bg-accent bg-bg-card flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-brand-accent-light text-brand-accent flex items-center justify-center font-semibold text-[0.8rem] border border-bg-accent">
              SR
            </div>
            <div className="leading-tight">
              <div className="text-[0.82rem] font-semibold text-text-primary">Srunaic</div>
              <div className="text-[0.7rem] text-text-muted">Client & Cloud Backend Engineer</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
