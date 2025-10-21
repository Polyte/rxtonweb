import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Shield,
  Zap,
  Users,
  Building2,
  Award,
  Code,
  HeadphonesIcon,
  Target,
  Heart,
  Globe,
  Lightbulb,
  Phone,
  MapPin,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AfricanPattern } from "../components/AfricanPattern";
import { HeroCarousel } from "../components/HeroCarousel";
import { TestimonialsSection } from "../components/TestimonialsSection";

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast Performance",
      description:
        "Optimized systems built for African markets with low-latency solutions",
      gradient: "from-orange-600 to-red-600",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "Bank-grade security protecting your data and transactions",
      gradient: "from-green-600 to-teal-600",
    },
    {
      icon: Users,
      title: "Local Expert Support",
      description:
        "24/7 dedicated South African support team in Alberton",
      gradient: "from-amber-600 to-yellow-600",
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description:
        "Grow from startup to enterprise with our flexible systems",
      gradient: "from-purple-600 to-pink-600",
    },
  ];



  const industries = [
    {
      icon: Building2,
      title: "Retail & Commerce",
      description:
        "POS systems for retail stores, spaza shops, and malls",
      projects: "200+",
      gradient: "from-orange-600 to-amber-600",
    },
    {
      icon: Code,
      title: "Technology & Startups",
      description:
        "Custom software for African tech innovators",
      projects: "150+",
      gradient: "from-green-600 to-emerald-600",
    },
    {
      icon: HeadphonesIcon,
      title: "Hospitality",
      description:
        "Systems for restaurants, hotels, and entertainment",
      projects: "100+",
      gradient: "from-red-600 to-pink-600",
    },
    {
      icon: Award,
      title: "Enterprise",
      description:
        "Scalable solutions for large African organizations",
      projects: "50+",
      gradient: "from-purple-600 to-indigo-600",
    },
  ];

  const caseStudies = [
    {
      company: "Ubuntu Stores",
      industry: "Retail Chain",
      challenge: "Managing inventory across 15 locations",
      solution: "Cloud-based POS with real-time sync",
      result: "40% reduction in stock discrepancies",
      image:
        "https://images.unsplash.com/photo-1708618900217-a82bb87bffc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3MlMjBzeXN0ZW0lMjBzcGVlZHBvaW50JTIwbWFjaGluZSUyMHBheW1lbnQlMjB0ZXJtaW5hbHxlbnwxfHx8fDE3NjEwNzcyMjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      company: "Jozi Eats",
      industry: "Restaurant Group",
      challenge: "Load shedding disrupting operations",
      solution: "Offline-first POS with mobile ordering",
      result: "Zero downtime during power cuts",
      image:
        "https://images.unsplash.com/photo-1658282513806-fde34e4fed90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwcG9zJTIwcGF5bWVudCUyMHRlcm1pbmFsJTIwY2FzaGllcnxlbnwxfHx8fDE3NjEwNzc4Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      company: "African Innovations",
      industry: "Tech Startup",
      challenge: "Building MVP for mobile banking",
      solution: "Custom fintech platform",
      result: "10,000 users in first month",
      image:
        "https://images.unsplash.com/photo-1554306274-f23873d9a26c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nJTIwc2NyZWVuc3xlbnwxfHx8fDE3NjEwNzY2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Ubuntu Philosophy",
      description:
        "We believe in collective success - your growth is our growth",
      color: "text-red-600",
    },
    {
      icon: Lightbulb,
      title: "African Innovation",
      description:
        "Solutions designed for African challenges and opportunities",
      color: "text-yellow-600",
    },
    {
      icon: Globe,
      title: "Global Standards",
      description:
        "World-class technology with local understanding",
      color: "text-green-600",
    },
    {
      icon: Target,
      title: "Results Driven",
      description: "We measure success by your business growth",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="size-full">
      {/* Hero Carousel - Service Offerings */}
      <HeroCarousel />

      {/* Values Section */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <AfricanPattern variant="modern" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 text-">
              Why Choose{" "}
              <span className="african-gradient-text">
                Roxton Enterprises
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Technology solutions built specifically for
              African business challenges
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-orange-500/50 group cursor-pointer bg-white/80 backdrop-blur-sm">
                  <motion.div
                    className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              Industries We{" "}
              <span className="african-gradient-text">
                Serve
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Delivering specialized solutions across multiple
              African sectors
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${industry.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <industry.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {industry.description}
                  </p>
                  <p className="text-xs african-gradient-text">
                    {industry.projects} Projects Completed
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50/30 relative overflow-hidden">
        <AfricanPattern
          variant="tribal"
          className="opacity-5"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Success{" "}
              <span className="african-gradient-text">
                Stories
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real African businesses achieving real results
              with our solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={study.image}
                      alt={study.company}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl text-white mb-1">
                        {study.company}
                      </h3>
                      <p className="text-sm text-white/80">
                        {study.industry}
                      </p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">
                        Challenge
                      </p>
                      <p className="text-gray-700">
                        {study.challenge}
                      </p>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">
                        Solution
                      </p>
                      <p className="text-gray-700">
                        {study.solution}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-sm african-gradient-text">
                        <strong>Result:</strong> {study.result}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection 
        title="What African Leaders Say"
        subtitle="Hear from businesses across Africa that we've helped transform"
        limit={4}
        variant="light"
      />

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 tech-grid opacity-20" />

        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-white/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
                Ready to Transform Your Business?
              </h2>
              <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-3xl mx-auto">
                Join hundreds of businesses that have elevated
                their operations with our innovative solutions.
                Let's discuss how we can help you achieve your
                goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all duration-300 group px-8"
                  >
                    <Phone className="mr-2 w-5 h-5" />
                    Get Started Today
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                  >
                    View Our Services
                  </Button>
                </Link>
              </div>

              {/* Contact Info */}
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/70">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>Alberton, Gauteng, 1449</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>060 555 3501</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}