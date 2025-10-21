import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { Card } from './ui/card';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'typescript' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="relative bg-slate-950 text-white p-0 overflow-hidden border-2 border-blue-600/30">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
        <span className="text-sm text-gray-400">{language}</span>
        <button
          onClick={handleCopy}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4 text-gray-400" />
          )}
        </button>
      </div>

      {/* Code content */}
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm">
          <code>{code}</code>
        </pre>
      </div>

      {/* Animated gradient border effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.3), transparent)',
            'linear-gradient(180deg, transparent, rgba(168, 85, 247, 0.3), transparent)',
            'linear-gradient(270deg, transparent, rgba(236, 72, 153, 0.3), transparent)',
            'linear-gradient(360deg, transparent, rgba(59, 130, 246, 0.3), transparent)',
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ mixBlendMode: 'overlay' }}
      />
    </Card>
  );
}
