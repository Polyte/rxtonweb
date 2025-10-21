import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: 'left' | 'center' | 'right';
  children?: ReactNode;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  badge,
  align = 'center',
  children 
}: SectionHeaderProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  const justifyClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  return (
    <div className={`mb-12 lg:mb-16 ${alignClasses[align]}`}>
      {badge && (
        <motion.div
          className={`flex ${justifyClasses[align]} mb-6`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/10 border border-blue-600/20 rounded-full">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse" />
            <span className="text-sm bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {badge}
            </span>
          </div>
        </motion.div>
      )}

      <motion.h2
        className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title.split(' ').map((word, index) => {
          const specialWords = ['Roxton', 'Services', 'Technology', 'Solutions', 'Enterprise', 'Innovation', 'Digital', 'Future'];
          const isSpecial = specialWords.includes(word);
          
          return (
            <span key={index}>
              {isSpecial ? (
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {word}
                </span>
              ) : (
                word
              )}{' '}
            </span>
          );
        })}
      </motion.h2>

      {subtitle && (
        <motion.p
          className={`text-lg text-foreground/70 leading-relaxed ${align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}

      {children && (
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
