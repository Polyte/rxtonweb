import { motion } from 'motion/react';
import { CreditCard, Smartphone, Wifi, Battery, TrendingUp, Shield, Cloud, Zap } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function POSSolutionsPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    { icon: Battery, title: 'Load-Shedding Proof', description: 'Works offline with battery backup systems' },
    { icon: Smartphone, title: 'Mobile Money', description: 'Accept all mobile money payments' },
    { icon: CreditCard, title: 'Card Payments', description: 'Visa, Mastercard, and all major cards' },
    { icon: Wifi, title: 'Offline Mode', description: 'Continue selling during internet outages' },
    { icon: TrendingUp, title: 'Real-Time Reports', description: 'Sales analytics and inventory tracking' },
    { icon: Shield, title: 'Secure Payments', description: 'PCI-compliant payment processing' },
    { icon: Cloud, title: 'Cloud Backup', description: 'Automatic data backup and sync' },
    { icon: Zap, title: 'Fast Checkout', description: 'Quick transactions keep customers happy' },
  ];

  return (
    <PageLayout 
      title="POS Solutions" 
      subtitle="Modern point-of-sale systems built for South African businesses"
      videoUrl="https://videos.pexels.com/video-files/5495787/5495787-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl mb-6">POS Systems That Work</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Load-shedding proof point-of-sale systems with mobile money, card payments, and real-time reporting.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Get POS System</Button>
            <Button size="lg" variant="outline">View Demo</Button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
              <Card className="p-6 h-full card-hover">
                <feature.icon className="w-10 h-10 mb-4 text-primary" />
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-3xl mb-4">Ready to Upgrade Your POS?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a demo and see how our POS system can transform your business.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Book a Demo</Button>
        </div>
      </div>

      <ServiceEnquiryDialog open={enquiryOpen} onOpenChange={setEnquiryOpen} service="POS Solutions" />
    </PageLayout>
  );
}
