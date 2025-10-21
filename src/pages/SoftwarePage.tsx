import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Code, CheckCircle, ArrowRight, Smartphone, Cloud, 
  Database, Globe, Layers, Lock, Zap, RefreshCw
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';

export default function SoftwarePage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const services = [
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      description: 'Native iOS and Android apps, or cross-platform solutions using React Native and Flutter',
    },
    {
      icon: Globe,
      title: 'Web Applications',
      description: 'Progressive Web Apps (PWAs) and cloud-based platforms that work offline',
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Scalable APIs, databases, and server infrastructure for your applications',
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'AWS, Azure, and Google Cloud deployment with automatic scaling',
    },
    {
      icon: RefreshCw,
      title: 'System Integration',
      description: 'Connect your existing systems with modern APIs and middleware',
    },
    {
      icon: Lock,
      title: 'Security & Compliance',
      description: 'Built-in security features and compliance with industry standards',
    },
  ];

  const technologies = [
    'React & Next.js',
    'Node.js & Python',
    'React Native & Flutter',
    'PostgreSQL & MongoDB',
    'AWS & Azure',
    'Docker & Kubernetes',
    'GraphQL & REST APIs',
    'TypeScript',
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements and create a detailed project roadmap',
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Interactive mockups and user experience design for approval',
    },
    {
      step: '03',
      title: 'Development',
      description: 'Agile development with regular updates and testing cycles',
    },
    {
      step: '04',
      title: 'Testing & QA',
      description: 'Comprehensive testing across devices and user scenarios',
    },
    {
      step: '05',
      title: 'Deployment & Support',
      description: 'Smooth launch with ongoing maintenance and updates',
    },
  ];

  const portfolio = [
    {
      title: 'E-commerce Platform',
      description: 'Multi-vendor marketplace with mobile money integration',
      tags: ['Web App', 'Mobile', 'Payment Integration'],
    },
    {
      title: 'Logistics Management',
      description: 'Fleet tracking and delivery management system',
      tags: ['Web App', 'GPS', 'Real-time'],
    },
    {
      title: 'Healthcare Portal',
      description: 'Patient management and telemedicine platform',
      tags: ['HIPAA Compliant', 'Mobile', 'Cloud'],
    },
    {
      title: 'Financial Services App',
      description: 'Mobile banking and wallet solution',
      tags: ['Fintech', 'Security', 'Mobile'],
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
            <source src="https://videos.pexels.com/video-files/3130284/3130284-uhd_2560_1440_30fps.mp4" type="video/mp4" />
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
              <Code className="w-5 h-5 text-white" />
              <span className="text-sm text-white">Custom Software Development</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 text-white">
              Bespoke Software Solutions
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto">
              Custom applications designed for optimal performance. From mobile apps to web platforms, 
              built to your exact specifications with cutting-edge technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all duration-300 group px-8"
              >
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white px-8"
                >
                  View Portfolio
                </Button>
              </Link>
            </div>

            {/* Quick stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">150+</div>
                <div className="text-sm text-white/70">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">98%</div>
                <div className="text-sm text-white/70">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-white mb-2">5yrs</div>
                <div className="text-sm text-white/70">Average Experience</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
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
              What We Build
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Full-stack development services for modern businesses
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full card-hover border-neutral-200 dark:border-neutral-800">
                  <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-900 rounded-xl flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                  </div>
                  <h3 className="text-xl mb-2">{service.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1591238372408-8b98667c0460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGhhcmR3YXJlfGVufDF8fHx8MTc2MTAyMjgyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern Technologies"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl mb-6">
                Modern Technology Stack
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
                We use industry-leading technologies to build scalable, 
                secure, and high-performance applications.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {technologies.map((tech, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-neutral-900 dark:text-white shrink-0" />
                    <span className="text-neutral-700 dark:text-neutral-300">{tech}</span>
                  </div>
                ))}
              </div>
              <Button
                size="lg"
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-900"
              >
                Discuss Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Our Development Process
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Transparent, collaborative approach from concept to launch
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 border-neutral-200 dark:border-neutral-800 card-hover">
                  <div className="flex items-start gap-6">
                    <div className="text-5xl text-neutral-200 dark:text-neutral-800 select-none">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-2">{step.title}</h3>
                      <p className="text-neutral-600 dark:text-neutral-400">{step.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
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
              Recent Projects
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Examples of custom solutions we've built for our clients
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-8">
            {portfolio.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full border-neutral-200 dark:border-neutral-800 card-hover">
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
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
              Let's Build Something Amazing
            </h2>
            <p className="text-lg text-white/80 mb-10">
              Turn your ideas into reality with our expert development team.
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
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <ServiceEnquiryDialog
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        serviceName="Bespoke Software Development"
      />
    </div>
  );
}
