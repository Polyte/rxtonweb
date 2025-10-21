import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Headphones, CheckCircle, ArrowRight, Clock, MessageCircle, 
  MapPin, Phone, Mail, Users, Award, Star
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';

export default function SupportPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const features = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock support via phone, email, and WhatsApp',
    },
    {
      icon: MessageCircle,
      title: 'Multi-Channel Support',
      description: 'Reach us through your preferred communication method',
    },
    {
      icon: MapPin,
      title: 'On-Site Visits',
      description: 'Same-day on-site support available in Gauteng',
    },
    {
      icon: Users,
      title: 'Dedicated Team',
      description: 'Your own account manager who knows your business',
    },
    {
      icon: Award,
      title: 'Expert Technicians',
      description: 'Certified professionals with years of experience',
    },
    {
      icon: Star,
      title: 'Proactive Monitoring',
      description: 'We catch issues before they become problems',
    },
  ];

  const channels = [
    {
      icon: Phone,
      title: 'Phone Support',
      detail: '+27 11 XXX XXXX',
      availability: '24/7',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      detail: '+27 XX XXX XXXX',
      availability: '24/7',
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'support@roxtonenterprise.co.za',
      availability: '<2 hour response',
    },
    {
      icon: MapPin,
      title: 'On-Site',
      detail: 'Alberton & Gauteng',
      availability: 'Same day',
    },
  ];



  const languages = [
    'English',
    'Afrikaans',
    'Zulu',
    'Xhosa',
    'Sotho',
    'Tswana',
  ];

  const packages = [
    {
      name: 'Basic',
      price: 'R1,500',
      period: '/month',
      description: 'Essential support for small businesses',
      features: [
        'Email support (24-hour response)',
        'Phone support (business hours)',
        'Remote assistance',
        'Software updates',
        'Monthly system check',
      ],
    },
    {
      name: 'Professional',
      price: 'R3,500',
      period: '/month',
      popular: true,
      description: 'Comprehensive support for growing businesses',
      features: [
        'Priority email support (2-hour response)',
        '24/7 phone & WhatsApp support',
        'Remote & on-site assistance',
        'Proactive monitoring',
        'Weekly system checks',
        'Dedicated account manager',
        'Software updates & patches',
      ],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Full-service support for large organizations',
      features: [
        'Immediate priority response',
        '24/7 multi-channel support',
        'On-site technician visits',
        'Real-time system monitoring',
        'Daily automated checks',
        'Dedicated support team',
        'Custom SLA agreements',
        'Training & consultation',
      ],
    },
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
            <source src="https://videos.pexels.com/video-files/3252175/3252175-uhd_2560_1440_25fps.mp4" type="video/mp4" />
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
              <Headphones className="w-5 h-5 text-white" />
              <span className="text-sm text-white">24/7 Local Support</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 text-white">
              Always Here to Help
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto">
              South African-based support team that understands your business. Get help in your language 
              via phone, WhatsApp, or on-site visits in Gauteng.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all duration-300 group px-8"
              >
                Get Support Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  Contact Team
                </Button>
              </Link>
            </div>

            {/* Quick stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">5min</div>
                <div className="text-sm text-white/70">Avg Response</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">24/7</div>
                <div className="text-sm text-white/70">Availability</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">98%</div>
                <div className="text-sm text-white/70">Satisfaction</div>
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
              Support That Cares
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Real people, real solutions, whenever you need us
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

      {/* Support Channels */}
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
              How to Reach Us
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Multiple ways to get the help you need
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {channels.map((channel, index) => (
              <motion.div
                key={channel.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center card-hover border-neutral-200 dark:border-neutral-800">
                  <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-900 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <channel.icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                  </div>
                  <h3 className="text-lg mb-2">{channel.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">{channel.detail}</p>
                  <div className="text-xs text-neutral-500 dark:text-neutral-500">{channel.availability}</div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Language Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl mb-6">Multi-Language Support</h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              We provide support in multiple South African languages
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-full text-sm"
                >
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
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
              Support Packages
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Choose the level of support that fits your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`p-8 h-full ${pkg.popular ? 'border-2 border-neutral-900 dark:border-white shadow-xl' : 'border-neutral-200 dark:border-neutral-800'}`}>
                  {pkg.popular && (
                    <div className="text-sm px-4 py-1 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full inline-block mb-4">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl mb-2">{pkg.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl">{pkg.price}</span>
                    <span className="text-neutral-600 dark:text-neutral-400">{pkg.period}</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                        <span className="text-neutral-700 dark:text-neutral-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => setIsEnquiryOpen(true)}
                    className={`w-full ${pkg.popular ? 'bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-900' : ''}`}
                    variant={pkg.popular ? 'default' : 'outline'}
                  >
                    Get Started
                  </Button>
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
              Need Help Right Now?
            </h2>
            <p className="text-lg text-white/80 mb-10">
              Our support team is standing by to assist you with any questions or issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 px-8"
              >
                Get Support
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
        serviceName="Support Services"
      />
    </div>
  );
}
