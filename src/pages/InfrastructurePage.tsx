import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Server, CheckCircle, ArrowRight, Shield, Zap, 
  Database, Cloud, Lock, TrendingUp, Activity, Clock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';

export default function InfrastructurePage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const features = [
    {
      icon: Shield,
      title: 'Redundant Systems',
      description: 'Multiple backup systems ensure zero downtime for critical operations',
    },
    {
      icon: Activity,
      title: '24/7 Monitoring',
      description: 'Real-time monitoring with instant alerts for any issues',
    },
    {
      icon: Zap,
      title: 'Load-Shedding Ready',
      description: 'Backup power and failover systems for uninterrupted service',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Military-grade encryption and multi-layer security protocols',
    },
    {
      icon: TrendingUp,
      title: 'Auto-Scaling',
      description: 'Infrastructure that grows with your business needs',
    },
    {
      icon: Database,
      title: 'Data Backup',
      description: 'Automated backups with disaster recovery capabilities',
    },
  ];

  const benefits = [
    '99.9% uptime guarantee',
    'Load-shedding protection with backup power',
    'Real-time monitoring and alerts',
    'Automated disaster recovery',
    'Scalable infrastructure',
    'Compliance with industry standards',
    'Local South African data centers',
    'Dedicated technical support',
  ];



  const stats = [
    { label: 'Uptime', value: '99.9%' },
    { label: 'Response Time', value: '<2min' },
    { label: 'Data Centers', value: '3+' },
    { label: 'Servers Managed', value: '200+' },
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
            <source src="https://videos.pexels.com/video-files/2611089/2611089-uhd_2560_1440_30fps.mp4" type="video/mp4" />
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
              <Server className="w-5 h-5 text-white" />
              <span className="text-sm text-white">Enterprise Infrastructure</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 text-white">
              Rock-Solid Infrastructure
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto">
              Enterprise server solutions with redundant systems, 24/7 monitoring, and guaranteed uptime 
              for mission-critical operations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all duration-300 group px-8"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  Consult an Expert
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl sm:text-4xl text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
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
              Enterprise-Grade Features
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Infrastructure built for reliability and performance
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
                Why Choose Our Infrastructure?
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
                Built for South African businesses with solutions for power outages, 
                connectivity issues, and the need for reliable, secure systems.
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
                Request a Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-neutral-800 rounded-2xl shadow-2xl flex items-center justify-center">
                <Server className="w-32 h-32 text-neutral-400 dark:text-neutral-600" />
              </div>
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
              Ready for Reliable Infrastructure?
            </h2>
            <p className="text-lg text-white/80 mb-10">
              Let's discuss your infrastructure needs and build a solution that ensures 24/7 availability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 px-8"
              >
                Get a Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <ServiceEnquiryDialog
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        serviceName="Server Infrastructure"
      />
    </div>
  );
}
