import { motion } from 'motion/react';
import { Smartphone, Apple, Chrome, Code, Zap, Users, Lock, RefreshCw } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function AppDevelopmentPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    {
      icon: Apple,
      title: 'iOS Development',
      description: 'Native iOS apps built with Swift for optimal performance',
    },
    {
      icon: Chrome,
      title: 'Android Development',
      description: 'Native Android apps using Kotlin and modern architecture',
    },
    {
      icon: Code,
      title: 'Cross-Platform',
      description: 'React Native & Flutter for iOS and Android from one codebase',
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized for speed, battery life, and user experience',
    },
    {
      icon: Users,
      title: 'User-Centric Design',
      description: 'Intuitive interfaces that users love to interact with',
    },
    {
      icon: Lock,
      title: 'Secure & Private',
      description: 'Built with security best practices and data encryption',
    },
    {
      icon: RefreshCw,
      title: 'Cloud Sync',
      description: 'Real-time synchronization across devices',
    },
    {
      icon: Smartphone,
      title: 'Offline Support',
      description: 'Apps that work seamlessly even without internet',
    },
  ];

  const process = [
    { step: '01', title: 'Discovery', desc: 'Understand your vision and requirements' },
    { step: '02', title: 'Design', desc: 'Create beautiful UI/UX mockups' },
    { step: '03', title: 'Development', desc: 'Build with clean, scalable code' },
    { step: '04', title: 'Testing', desc: 'Rigorous QA and user testing' },
    { step: '05', title: 'Launch', desc: 'Deploy to App Store & Google Play' },
    { step: '06', title: 'Support', desc: 'Ongoing maintenance and updates' },
  ];

  return (
    <PageLayout
      title="App Development Services"
      subtitle="Native and cross-platform mobile apps that users love"
      videoUrl="https://videos.pexels.com/video-files/7688336/7688336-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl mb-6">
            Mobile Apps That Perform
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            From concept to App Store launch, we build mobile experiences that engage users and drive business results.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">
              Start Your App
            </Button>
            <Button size="lg" variant="outline">
              View Portfolio
            </Button>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full card-hover">
                <feature.icon className="w-10 h-10 mb-4 text-primary" />
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Development Process</h2>
            <p className="text-muted-foreground">From idea to launch in 6 simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl">
                  {item.step}
                </div>
                <h3 className="mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Platforms */}
        <div className="bg-secondary rounded-2xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">We Build For All Platforms</h2>
            <p className="text-muted-foreground">Choose the right approach for your needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 text-center">
              <Apple className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl mb-2">iOS Native</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Swift & SwiftUI for the best iOS experience
              </p>
              <ul className="text-sm space-y-2 text-left">
                <li>• Best performance</li>
                <li>• Native features</li>
                <li>• App Store optimized</li>
              </ul>
            </Card>
            <Card className="p-8 text-center">
              <Chrome className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl mb-2">Android Native</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Kotlin & Jetpack for modern Android apps
              </p>
              <ul className="text-sm space-y-2 text-left">
                <li>• Material Design</li>
                <li>• Wide reach</li>
                <li>• Google Play ready</li>
              </ul>
            </Card>
            <Card className="p-8 text-center">
              <Code className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl mb-2">Cross-Platform</h3>
              <p className="text-sm text-muted-foreground mb-4">
                React Native or Flutter for both platforms
              </p>
              <ul className="text-sm space-y-2 text-left">
                <li>• Cost-effective</li>
                <li>• Faster development</li>
                <li>• Single codebase</li>
              </ul>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <h2 className="text-3xl mb-4">Ready to Build Your App?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's turn your app idea into reality. Schedule a consultation today.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">
            Get Started Today
          </Button>
        </motion.div>
      </div>

      <ServiceEnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        service="App Development"
      />
    </PageLayout>
  );
}
