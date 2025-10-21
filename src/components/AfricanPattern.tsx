import { motion } from 'motion/react';

interface AfricanPatternProps {
  variant?: 'kente' | 'geometric' | 'tribal' | 'modern';
  className?: string;
  animate?: boolean;
}

export function AfricanPattern({ variant = 'geometric', className = '', animate = true }: AfricanPatternProps) {
  const patterns = {
    kente: (
      <svg className={`w-full h-full opacity-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="kente" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="20" height="100" fill="#ff6b35" opacity="0.3" />
            <rect x="20" y="0" width="20" height="100" fill="#f4a261" opacity="0.3" />
            <rect x="40" y="0" width="20" height="100" fill="#ffd60a" opacity="0.3" />
            <rect x="60" y="0" width="20" height="100" fill="#2d6a4f" opacity="0.3" />
            <rect x="80" y="0" width="20" height="100" fill="#118ab2" opacity="0.3" />
            <rect x="0" y="0" width="100" height="5" fill="#d32f2f" opacity="0.5" />
            <rect x="0" y="20" width="100" height="5" fill="#d32f2f" opacity="0.5" />
            <rect x="0" y="40" width="100" height="5" fill="#d32f2f" opacity="0.5" />
            <rect x="0" y="60" width="100" height="5" fill="#d32f2f" opacity="0.5" />
            <rect x="0" y="80" width="100" height="5" fill="#d32f2f" opacity="0.5" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#kente)" />
      </svg>
    ),
    geometric: (
      <svg className={`w-full h-full opacity-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="geometric" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="30" fill="none" stroke="#ff6b35" strokeWidth="2" />
            <circle cx="40" cy="40" r="20" fill="none" stroke="#f4a261" strokeWidth="2" />
            <circle cx="40" cy="40" r="10" fill="#ffd60a" opacity="0.5" />
            <line x1="10" y1="40" x2="70" y2="40" stroke="#2d6a4f" strokeWidth="2" />
            <line x1="40" y1="10" x2="40" y2="70" stroke="#2d6a4f" strokeWidth="2" />
            <polygon points="40,15 50,30 30,30" fill="#118ab2" opacity="0.6" />
            <polygon points="40,65 50,50 30,50" fill="#118ab2" opacity="0.6" />
            <polygon points="15,40 30,50 30,30" fill="#7209b7" opacity="0.6" />
            <polygon points="65,40 50,50 50,30" fill="#7209b7" opacity="0.6" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#geometric)" />
      </svg>
    ),
    tribal: (
      <svg className={`w-full h-full opacity-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="tribal" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M60,10 L80,50 L60,90 L40,50 Z" fill="none" stroke="#ff6b35" strokeWidth="3" />
            <path d="M60,30 L70,50 L60,70 L50,50 Z" fill="#f4a261" opacity="0.5" />
            <circle cx="60" cy="20" r="5" fill="#ffd60a" />
            <circle cx="60" cy="80" r="5" fill="#ffd60a" />
            <circle cx="40" cy="50" r="5" fill="#2d6a4f" />
            <circle cx="80" cy="50" r="5" fill="#2d6a4f" />
            <line x1="20" y1="20" x2="35" y2="35" stroke="#118ab2" strokeWidth="2" />
            <line x1="100" y1="20" x2="85" y2="35" stroke="#118ab2" strokeWidth="2" />
            <line x1="20" y1="100" x2="35" y2="85" stroke="#118ab2" strokeWidth="2" />
            <line x1="100" y1="100" x2="85" y2="85" stroke="#118ab2" strokeWidth="2" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#tribal)" />
      </svg>
    ),
    modern: (
      <svg className={`w-full h-full opacity-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="modern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="50" height="50" fill="#ff6b35" opacity="0.3" />
            <rect x="50" y="50" width="50" height="50" fill="#ff6b35" opacity="0.3" />
            <circle cx="25" cy="25" r="15" fill="#f4a261" opacity="0.5" />
            <circle cx="75" cy="75" r="15" fill="#ffd60a" opacity="0.5" />
            <rect x="40" y="0" width="20" height="100" fill="#2d6a4f" opacity="0.2" />
            <rect x="0" y="40" width="100" height="20" fill="#118ab2" opacity="0.2" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#modern)" />
      </svg>
    ),
  };

  if (!animate) {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {patterns[variant]}
      </div>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {patterns[variant]}
    </motion.div>
  );
}
