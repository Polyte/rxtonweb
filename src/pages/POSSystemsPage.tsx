import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  CreditCard, CheckCircle, ArrowRight, Zap, Wifi, 
  Battery, Shield, Smartphone, Cloud, BarChart,
  Settings, Package, TrendingUp
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';

export default function POSSystemsPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const features = [
    {
      icon: Wifi,
      title: 'Offline-First Operation',
      description: 'Works perfectly during load shedding with automatic cloud sync when online',
    },
    {
      icon: Smartphone,
      title: 'Mobile Money Integration',
      description: 'Accept M-Pesa, MTN, Airtel Money, and other popular payment methods',
    },
    {
      icon: TrendingUp,
      title: 'Multi-Currency Support',
      description: 'Handle ZAR, NGN, KES, GHS, and other African currencies seamlessly',
    },
    {
      icon: Cloud,
      title: 'Cloud Sync',
      description: 'Automatic data synchronization across all your locations',
    },
    {
      icon: Package,
      title: 'Inventory Management',
      description: 'Real-time stock tracking with barcode scanning and alerts',
    },
    {
      icon: BarChart,
      title: 'Business Analytics',
      description: 'Detailed reports and insights to grow your business',
    },
  ];

  const benefits = [
    'Zero downtime during power cuts',
    'Accept all popular African payment methods',
    'Real-time business insights and reporting',
    'Reduce stock losses by up to 40%',
    'Multi-store management from one dashboard',
    'Customer loyalty program built-in',
    'SMS receipts for feature phones',
    '24/7 local support in your language',
  ];

  return (
    <div className="size-full">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        </div>

        <div className="absolute inset-0 tech-grid opacity-20" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/20">
              <CreditCard className="w-5 h-5 text-white" />
              <span className="text-sm text-white">Enterprise-Grade POS Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 text-white">
              POS Systems Built for Africa
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto">
              Load-shedding proof systems with offline mode, mobile money integration, and multi-currency support. 
              Built for reliability in challenging environments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all duration-300 group px-8"
              >
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  Schedule a Demo
                </Button>
              </Link>
            </div>

            {/* Quick stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">99.9%</div>
                <div className="text-sm text-white/70">Uptime</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">24/7</div>
                <div className="text-sm text-white/70">Support</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">500+</div>
                <div className="text-sm text-white/70">Businesses</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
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
              Powerful Features
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Everything you need to run your business efficiently
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full card-hover border-neutral-200 dark:border-neutral-800">
                  <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-900 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                  </div>
                  <h3 className="text-xl mb-2">{feature.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl mb-6">
                Why Choose Our POS Systems?
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
                Our POS systems are specifically designed for African businesses, 
                with features that address the unique challenges you face every day.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                    <span className="text-neutral-700 dark:text-neutral-300">{benefit}</span>
                  </div>
                ))}
              </div>
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="mt-8 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-900"
              >
                Request a Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1640552421447-1808735878e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTAzNDAzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="POS System Technology"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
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
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-white/80 mb-10">
              Get started with a free consultation and see how our POS systems can help your business thrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 px-8"
              >
                Request a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  Contact Sales
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <ServiceEnquiryDialog
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        serviceName="POS Systems"
      />
    </div>
  );
}
