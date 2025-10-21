import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  showHeader?: boolean;
  headerGradient?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  videoUrl?: string;
}

// Helper function to detect and convert YouTube URLs
function getYouTubeEmbedUrl(url: string): string | null {
  const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(youtubeRegex);
  
  if (match && match[1]) {
    const videoId = match[1];
    // Include playlist parameter for looping to work
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&playlist=${videoId}&playsinline=1`;
  }
  
  return null;
}

export function PageLayout({ 
  children, 
  title, 
  subtitle, 
  showHeader = true,
  headerGradient = 'from-slate-50 via-blue-50/50 to-purple-50/50',
  maxWidth = 'full',
  videoUrl
}: PageLayoutProps) {
  const maxWidthClasses = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-full',
  };

  // Check if videoUrl is a YouTube URL
  const youtubeEmbedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;
  const isYouTube = !!youtubeEmbedUrl;

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      {showHeader && title && (
        <section className={`relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden ${!videoUrl ? `bg-gradient-to-br ${headerGradient}` : 'bg-black'}`}>
          {/* Video Background */}
          {videoUrl && (
            <div className="absolute inset-0 overflow-hidden">
              {isYouTube ? (
                <iframe
                  src={youtubeEmbedUrl!}
                  className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
                  style={{
                    width: '100vw',
                    height: '100vh',
                    transform: 'scale(1.5)',
                    transformOrigin: 'center',
                  }}
                  allow="autoplay; encrypted-media"
                  frameBorder="0"
                  title="Background Video"
                />
              ) : (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                >
                  <source src={videoUrl} type="video/mp4" />
                </video>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
            </div>
          )}
          
          {/* Animated background elements (only show if no video) */}
          {!videoUrl && (
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-blob" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
            </div>
          )}

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              className="text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className={`inline-flex items-center gap-2 px-5 py-2.5 backdrop-blur-sm rounded-full mb-8 border shadow-lg ${
                  videoUrl 
                    ? 'bg-white/10 border-white/20' 
                    : 'bg-white/80 border-blue-200/50'
                }`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse" />
                <span className={`text-sm ${
                  videoUrl 
                    ? 'text-white' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
                }`}>
                  Roxton Enterprises
                </span>
              </motion.div>

              <h1 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 ${videoUrl ? 'text-white' : ''}`}>
                {title.split(' ').map((word, index) => {
                  const specialWords = ['Roxton', 'Services', 'About', 'Careers', 'Contact', 'Enterprise', 'Enterprises', 'Technology', 'Solutions'];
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
              </h1>

              {subtitle && (
                <motion.p
                  className={`text-lg sm:text-xl leading-relaxed ${
                    videoUrl ? 'text-white/90' : 'text-foreground/70'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {subtitle}
                </motion.p>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Page Content */}
      <div className={`${maxWidthClasses[maxWidth]} mx-auto`}>
        {children}
      </div>
    </div>
  );
}
