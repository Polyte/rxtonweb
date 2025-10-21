import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Zap, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { AfricanPattern } from "./AfricanPattern";

interface AfricanHeroSectionProps {
  title: string;
  subtitle: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  showStats?: boolean;
}

export function AfricanHeroSection({
  title,
  subtitle,
  description,
  ctaText = "Get Started",
  ctaLink = "/contact",
  showStats = false,
}: AfricanHeroSectionProps) {
  const stats = [
    { value: "50+", label: "Happy Clients" },
    { value: "15+", label: "Years" },
    { value: "98%", label: "Satisfaction" },
    { value: "24/7", label: "Support" },
  ];

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden bg-black text-white">
      {/* African Pattern Background */}
      <AfricanPattern variant="geometric" />

      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-orange-500/30 to-red-500/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-yellow-500/30 to-amber-500/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl animate-blob animation-delay-4000" />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg mb-8 border-2 border-orange-500/20"
          >
            <Sparkles className="w-5 h-5 text-orange-600" />
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Proudly African Tech Excellence
            </span>
            <Zap className="w-5 h-5 text-yellow-600" />
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl mb-4 leading-tight">
              {title}{" "}
              <span className="relative inline-block">
                <span className="relative z-10 african-gradient-text">
                  {subtitle}
                </span>
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-orange-500/20 via-yellow-500/20 to-red-500/20 blur-xl -z-10"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </span>
            </h1>
          </motion.div>

          {/* Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              {description}
            </motion.p>
          )}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link to={ctaLink}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 group text-white px-8 py-6 text-lg"
              >
                {ctaText}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-orange-600 text-orange-700 hover:bg-orange-50 px-8 py-6 text-lg group"
              >
                Explore Services
                <Globe className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          {showStats && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.6 + index * 0.1,
                  }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-2 border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-3xl lg:text-4xl mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-black pointer-events-none" />
    </section>
  );
}