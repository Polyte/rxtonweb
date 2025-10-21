import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'gradient' | 'dark' | 'transparent';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
}

export function SectionWrapper({ 
  children, 
  className = '',
  background = 'white',
  padding = 'lg',
  animate = true,
}: SectionWrapperProps) {
  const backgroundClasses = {
    white: 'bg-white dark:bg-slate-900',
    gray: 'bg-gradient-to-br from-slate-50 to-blue-50/50 dark:bg-slate-800',
    gradient: 'bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600',
    dark: 'bg-slate-950 text-white',
    transparent: 'bg-transparent',
  };

  const paddingClasses = {
    none: '',
    sm: 'py-12',
    md: 'py-16 lg:py-20',
    lg: 'py-20 lg:py-32',
    xl: 'py-24 lg:py-40',
  };

  const content = (
    <section className={`relative overflow-hidden ${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {children}
      </div>
    </section>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      {content}
    </motion.div>
  );
}
