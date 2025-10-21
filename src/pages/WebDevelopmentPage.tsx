import { motion } from 'motion/react';
import { Globe, Zap, Smartphone, Search, Code2, Palette, Shield, TrendingUp } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function WebDevelopmentPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized for speed with modern frameworks and best practices',
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      description: 'Perfect display on all devices - mobile, tablet, and desktop',
    },
    {
      icon: Search,
      title: 'SEO Optimized',
      description: 'Built-in SEO best practices to rank higher on search engines',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with SSL, firewalls, and monitoring',
    },
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Well-structured, maintainable code following industry standards',
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Unique designs tailored to your brand identity',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Solutions',
      description: 'Built to grow with your business needs',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'CDN integration for fast loading worldwide',
    },
  ];

  const technologies = [
    'React', 'Next.js', 'TypeScript', 'Tailwind CSS',
    'Node.js', 'MongoDB', 'PostgreSQL', 'AWS'
  ];

  return (
    <PageLayout
      title="Web Development Services"
      subtitle="Professional websites that drive results. Fast, responsive, and built to convert."
      videoUrl="https://videos.pexels.com/video-files/6804089/6804089-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl mb-6">
            Websites That Work
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            From simple landing pages to complex web applications, we build digital experiences that engage users and drive business growth.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">
            Start Your Project
          </Button>
        </motion.div>

        {/* Features Grid */}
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

        {/* Technologies */}
        <div className="text-center">
          <h2 className="text-3xl mb-4">Technologies We Use</h2>
          <p className="text-muted-foreground mb-8">Modern tech stack for modern web applications</p>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech) => (
              <motion.div
                key={tech}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-secondary rounded-lg"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center bg-secondary rounded-2xl p-12"
        >
          <h2 className="text-3xl mb-4">Ready to Build Your Website?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a website that exceeds your expectations.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">
            Request a Quote
          </Button>
        </motion.div>
      </div>

      <ServiceEnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        service="Web Development"
      />
    </PageLayout>
  );
}
