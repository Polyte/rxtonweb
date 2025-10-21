import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CreditCard,
  Code,
  Headphones,
  Server,
  Shield,
  Cloud,
  Network,
  Smartphone,
  Palette,
  Globe,
  Wallet,
  Banknote,
  MapPin,
  CheckCircle2,
  Play,
  Zap,
  Wifi,
  Battery,
} from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const slides = [
    {
      title: "POS Solutions",
      subtitle: "Smart Payment Systems",
      description:
        "Load-shedding proof POS systems with offline mode, mobile money, and credit card integration. Built for South African businesses.",
      youtubeId: "cLuNpcqUAL0",
      isYoutube: true,
      icon: CreditCard,
      cta: "Watch Demo",
      ctaLink: "/services/pos-solutions",
      features: [
        "Offline Mode",
        "Multi-Payment",
        "Real-time Reports",
      ],
    },
    {
      title: "Web Development",
      subtitle: "Modern Websites",
      description:
        "Responsive, fast, and SEO-optimized websites built with cutting-edge technology. Perfect for businesses of all sizes.",
      youtubeId: "t25qTIxfnn0",
      isYoutube: true,
      icon: Globe,
      cta: "Watch Demo",
      ctaLink: "/services/web-development",
      features: ["Responsive", "SEO-Ready", "Fast Loading"],
    },
    {
      title: "App Development",
      subtitle: "Mobile Solutions",
      description:
        "Native iOS and Android apps or cross-platform solutions. From concept to deployment, we build apps that users love.",
      youtubeId: "Ki58W9DQPPA",
      isYoutube: true,
      icon: Smartphone,
      cta: "Watch Demo",
      ctaLink: "/services/app-development",
      features: ["iOS & Android", "Native Feel", "Cloud Sync"],
    },
    {
      title: "Telecommunications",
      subtitle: "Advanced Comms",
      description:
        "VoIP systems, unified communications, and business phone solutions. Stay connected with crystal-clear quality.",
      youtubeId: "etlJwloOKnU",
      isYoutube: true,
      icon: Headphones,
      cta: "Get Connected",
      ctaLink: "/services/telecommunications",
      features: ["VoIP Systems", "Cloud PBX", "HD Quality"],
    },
  ];

  // Auto-rotate slides every 1 minute, but stop after 3 minutes
  useEffect(() => {
    if (!autoplayEnabled) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 60000); // 1 minute = 60,000 milliseconds

    return () => clearInterval(timer);
  }, [slides.length, autoplayEnabled]);

  // Stop autoplay after 3 minutes (180,000 milliseconds)
  useEffect(() => {
    const stopTimer = setTimeout(() => {
      setAutoplayEnabled(false);
    }, 180000); // 3 minutes

    return () => clearTimeout(stopTimer);
  }, []);

  // Play video when video slide is active
  useEffect(() => {
    setVideoError(false);
    if (slides[currentSlide].isVideo && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((error) => {
        console.log("Video autoplay prevented:", error);
        // Autoplay might be blocked, that's okay
      });
    }
  }, [currentSlide, slides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length,
    );
  };

  return (
    <div className="relative h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          {/* Background Video/Image with Overlay */}
          <div className="absolute inset-0 bg-black">
            {slides[currentSlide].isYoutube ? (
              <>
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <iframe
                    ref={iframeRef}
                    src={`https://www.youtube.com/embed/${slides[currentSlide].youtubeId}?autoplay=1&mute=1&loop=1&playlist=${slides[currentSlide].youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`}
                    title="YouTube video player"
                    allow="autoplay; encrypted-media"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      width: "177.77vh",
                      minWidth: "100vw",
                      height: "56.25vw",
                      minHeight: "100vh",
                      transform: "translate(-50%, -50%)",
                      pointerEvents: "none",
                      border: "none",
                    }}
                  />
                </div>
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
              </>
            ) : slides[currentSlide].isVideo && !videoError ? (
              <>
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <video
                    ref={videoRef}
                    className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2"
                    style={{ objectFit: "cover" }}
                    loop
                    muted
                    playsInline
                    autoPlay
                    preload="auto"
                    onError={() => {
                      console.error("Video failed to load");
                      setVideoError(true);
                    }}
                    onLoadedData={() => {
                      if (videoRef.current) {
                        videoRef.current
                          .play()
                          .catch((e) =>
                            console.log("Play error:", e),
                          );
                      }
                    }}
                  >
                    <source
                      src={slides[currentSlide].video}
                      type="video/mp4"
                    />
                  </video>
                </div>
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
                {/* Subtle vignette effect */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.3) 100%)",
                  }}
                />
              </>
            ) : (
              <>
                <ImageWithFallback
                  src={
                    slides[currentSlide].image ||
                    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JraW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjEwNjg4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  }
                  alt={slides[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
              </>
            )}
          </div>

          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 tech-grid opacity-30" />

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/20"
                >
                  {(() => {
                    const Icon = slides[currentSlide].icon;
                    return (
                      <Icon className="w-5 h-5 text-white" />
                    );
                  })()}
                  <MapPin className="w-4 h-4 text-white" />
                  <span className="text-sm text-white">
                    Based in Alberton • Serving Africa
                  </span>
                </motion.div>

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-4 text-white leading-tight tracking-tight"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white/90 tracking-tight"
                >
                  {slides[currentSlide].subtitle}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-3xl"
                >
                  {slides[currentSlide].description}
                </motion.p>

                {/* Features */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex flex-wrap gap-3 mb-10"
                >
                  {slides[currentSlide].features.map(
                    (feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
                      >
                        <CheckCircle2 className="w-4 h-4 text-white" />
                        <span className="text-sm text-white">
                          {feature}
                        </span>
                      </div>
                    ),
                  )}
                </motion.div>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  {slides[currentSlide].isYoutube ? (
                    <>
                      <a
                        href={`https://www.youtube.com/watch?v=${slides[currentSlide].youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          size="lg"
                          className="bg-white text-black hover:bg-white/90 shadow-2xl transition-all duration-300 group px-8 h-14 text-base"
                        >
                          {slides[currentSlide].cta}
                          <Play className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                        </Button>
                      </a>
                      <Link to="/contact">
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm px-8 h-14 text-base"
                        >
                          Get Free Quote
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to={slides[currentSlide].ctaLink}>
                        <Button
                          size="lg"
                          className="bg-white text-black hover:bg-white/90 shadow-2xl transition-all duration-300 group px-8 h-14 text-base"
                        >
                          {slides[currentSlide].cta}
                          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                      <Link to="/contact">
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm px-8 h-14 text-base"
                        >
                          Get Free Quote
                        </Button>
                      </Link>
                    </>
                  )}
                </motion.div>

                {/* Info Icons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="mt-12 flex items-center gap-8 text-white/70 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>Load-Shedding Ready</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4" />
                    <span>Offline-First</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Battery className="w-4 h-4" />
                    <span>24/7 Support</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((slide, index) => {
          const SlideIcon = slide.icon;
          return (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`group flex flex-col items-center gap-2 transition-all duration-300`}
              aria-label={`Go to ${slide.title}`}
            >
              <div
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? "w-12 h-3 bg-white shadow-lg"
                    : "w-3 h-3 bg-white/40 hover:bg-white/60"
                }`}
              />
              {index === currentSlide && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-10 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                >
                  <div className="flex items-center gap-2">
                    <SlideIcon className="w-3 h-3 text-white" />
                    <span className="text-xs text-white whitespace-nowrap">
                      {slide.title}
                    </span>
                  </div>
                </motion.div>
              )}
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-10">
        <motion.div
          key={currentSlide}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 7, ease: "linear" }}
          className="h-full bg-white"
        />
      </div>
    </div>
  );
}