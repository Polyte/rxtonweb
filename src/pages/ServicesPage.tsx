import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CreditCard, Code, Server, Headphones, ArrowRight,
  Zap, Cloud, Shield, Clock, Globe, Smartphone, Palette,
  Network, Phone, Banknote, Wallet
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ServicesPage() {
  const services = [
    {
      id: 'pos-solutions',
      icon: CreditCard,
      title: 'POS Solutions',
      subtitle: 'Smart Payment Systems',
      description: 'Load-shedding proof point-of-sale systems with offline mode, mobile money integration, and card payment processing.',
      image: 'https://images.unsplash.com/photo-1722159475056-81b46e45f950?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwd29ya3NwYWNlJTIwZGVza3xlbnwxfHx8fDE3NjEwMzQ3NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Offline Mode', 'Mobile Money', 'Card Payments', 'Real-time Reports'],
      link: '/services/pos-solutions',
    },
    {
      id: 'web-development',
      icon: Globe,
      title: 'Web Development',
      subtitle: 'Modern Websites',
      description: 'Fast, responsive, and SEO-optimized websites built with cutting-edge technology. Perfect for businesses of all sizes.',
      image: 'https://images.unsplash.com/photo-1650600538903-ec09f670c391?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMHNjcmVlbnxlbnwxfHx8fDE3NjA5NjMyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Responsive', 'SEO-Ready', 'Fast Loading', 'Custom Design'],
      link: '/services/web-development',
    },
    {
      id: 'app-development',
      icon: Smartphone,
      title: 'App Development',
      subtitle: 'Mobile Solutions',
      description: 'Native iOS and Android apps or cross-platform solutions. From concept to App Store launch.',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjA5NjMyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['iOS & Android', 'Cross-Platform', 'Cloud Sync', 'Offline Support'],
      link: '/services/app-development',
    },
    {
      id: 'graphic-design',
      icon: Palette,
      title: 'Graphic Design',
      subtitle: 'Creative Branding',
      description: 'Stunning visuals that capture your brand essence. Logos, marketing materials, and complete brand identity packages.',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWdufGVufDF8fHx8MTc2MDk2MzI3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Brand Identity', 'Marketing Materials', 'Print & Digital', 'Fast Delivery'],
      link: '/services/graphic-design',
    },
    {
      id: 'networking',
      icon: Network,
      title: 'Networking',
      subtitle: 'Connected Enterprise',
      description: 'Robust network infrastructure with enterprise-grade security, seamless connectivity, and 24/7 monitoring.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JraW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjEwNjg4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Secure VPN', 'High-Speed', 'WiFi Solutions', '24/7 Monitoring'],
      link: '/services/networking',
    },
    {
      id: 'telecommunications',
      icon: Phone,
      title: 'Telecommunications',
      subtitle: 'Advanced Comms',
      description: 'VoIP systems, unified communications, and business phone solutions. Crystal-clear quality and reliability.',
      image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBob25lfGVufDF8fHx8MTc2MDk2MzI3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['VoIP Systems', 'Cloud PBX', 'Video Conferencing', 'HD Quality'],
      link: '/services/telecommunications',
    },
    {
      id: 'credit-card',
      icon: Banknote,
      title: 'Credit Card Services',
      subtitle: 'Merchant Solutions',
      description: 'Complete merchant services with competitive rates, fast settlements, and support for all major card networks.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVkaXQlMjBjYXJkJTIwcGF5bWVudHxlbnwxfHx8fDE3NjA5NjMyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Low Rates', 'Next-Day Settlement', 'All Cards', 'PCI Compliant'],
      link: '/services/credit-card',
    },
    {
      id: 'mobile-money',
      icon: Wallet,
      title: 'Mobile Money',
      subtitle: 'Digital Payments',
      description: 'Accept mobile payments seamlessly. Integration with all major mobile money providers for maximum reach.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwYXltZW50fGVufDF8fHx8MTc2MDk2MzI3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['All Networks', 'Instant Settlement', 'Easy Integration', 'Low Fees'],
      link: '/services/mobile-money',
    },
    {
      id: 'infrastructure',
      icon: Server,
      title: 'Cloud Infrastructure',
      subtitle: 'Enterprise Solutions',
      description: 'Rock-solid server infrastructure with redundant systems, 24/7 monitoring, and guaranteed uptime.',
      image: 'https://images.unsplash.com/photo-1595134334453-46c042d486f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByb29tJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjA5NzYxMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['99.9% Uptime', 'Auto-Scaling', '24/7 Monitoring', 'Cloud-First'],
      link: '/services/infrastructure',
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Fast & Reliable',
      description: 'Built for performance and reliability in challenging environments',
    },
    {
      icon: Cloud,
      title: 'Cloud-First',
      description: 'Modern cloud infrastructure with offline capabilities',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption and security protocols',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock support from our local team',
    },
  ];

  return (
    <div className="size-full">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1658552963426-1083cf9c495e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMGFic3RyYWN0fGVufDF8fHx8MTc2MTA2ODgzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Our Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="absolute inset-0 tech-grid opacity-20" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 text-white">
              Our Services
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto">
              Comprehensive technology solutions designed for modern businesses. 
              From POS systems to custom software, we deliver excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20 bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Professional services tailored to your business needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={service.link}>
                  <Card className="h-full overflow-hidden card-hover border-neutral-200 dark:border-neutral-800 group">
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <div className="w-12 h-12 bg-white dark:bg-neutral-900 rounded-xl flex items-center justify-center">
                          <service.icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                        {service.subtitle}
                      </div>
                      <h3 className="text-2xl mb-3">{service.title}</h3>
                      <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 rounded-full text-sm"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <Button
                        variant="ghost"
                        className="w-full justify-between group-hover:bg-neutral-100 dark:group-hover:bg-neutral-900"
                      >
                        Learn More
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Why Choose Roxton Enterprises
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              We deliver solutions that drive business growth
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center card-hover border-neutral-200 dark:border-neutral-800">
                  <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-900 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <benefit.icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                  </div>
                  <h3 className="text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 tech-grid opacity-20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/80 mb-10">
              Let's discuss your project and find the perfect solution for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-white text-neutral-900 hover:bg-neutral-100 px-8"
                >
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  Learn About Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
