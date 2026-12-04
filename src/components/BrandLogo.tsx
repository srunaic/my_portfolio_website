import React from 'react';

export const BrandLogo: React.FC<{ size?: number; className?: string }> = ({ size = 32, className = "" }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Luna-style: light surface + sage green, no neon glow */}
            <rect width="100" height="100" rx="22" fill="#F4F6F3" />
            <rect width="100" height="100" rx="22" stroke="#D9DFD6" strokeWidth="1.5" />

            <g strokeLinecap="round" strokeLinejoin="round" stroke="#8C9687" strokeWidth="2.2">
                <polygon points="50,22 76,37 50,52 24,37" fill="#8C9687" fillOpacity="0.18" />
                <polygon points="24,37 50,52 50,79 24,64" fill="#8C9687" fillOpacity="0.28" />
                <polygon points="50,52 76,37 76,64 50,79" fill="#8C9687" fillOpacity="0.38" />

                <circle cx="50" cy="52" r="5" fill="#8C9687" stroke="none" />

                <line x1="50" y1="22" x2="50" y2="13" strokeWidth="2" />
                <circle cx="50" cy="13" r="2.5" fill="#8C9687" stroke="none" />

                <line x1="76" y1="37" x2="86" y2="43" strokeWidth="2" />
                <circle cx="86" cy="43" r="2.5" fill="#8C9687" stroke="none" />

                <line x1="24" y1="37" x2="14" y2="43" strokeWidth="2" />
                <circle cx="14" cy="43" r="2.5" fill="#8C9687" stroke="none" />

                <line x1="50" y1="79" x2="50" y2="87" strokeWidth="2" />
                <circle cx="50" cy="87" r="2.5" fill="#8C9687" stroke="none" />
            </g>
        </svg>
    );
};
