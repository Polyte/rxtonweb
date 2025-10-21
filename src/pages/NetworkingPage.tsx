import { motion } from 'motion/react';
import { Network, Shield, Zap, Server, Wifi, Lock, Activity, Cloud } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function NetworkingPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    { icon: Network, title: 'Network Design', description: 'Custom network architecture tailored to your needs' },
    { icon: Shield, title: 'Secure VPN', description: 'Encrypted connections for remote workers' },
    { icon: Zap, title: 'High-Speed Connectivity', description: 'Enterprise-grade bandwidth and performance' },
    { icon: Server, title: 'Network Infrastructure', description: 'Switches, routers, and access points' },
    { icon: Wifi, title: 'Wireless Solutions', description: 'Reliable WiFi coverage throughout your facility' },
    { icon: Lock, title: 'Network Security', description: 'Firewalls, intrusion detection, and monitoring' },
    { icon: Activity, title: '24/7 Monitoring', description: 'Proactive network health monitoring' },
    { icon: Cloud, title: 'Cloud Integration', description: 'Seamless hybrid cloud connectivity' },
  ];

  return (
    <PageLayout 
      title="Networking Solutions" 
      subtitle="Enterprise networking infrastructure that keeps you connected"
      videoUrl="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_30fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl mb-6">Network Solutions That Scale</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Build a robust, secure, and scalable network infrastructure for your growing business.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Get Network Assessment</Button>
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

        <div className="bg-secondary rounded-2xl p-12 text-center">
          <h2 className="text-3xl mb-4">Need Network Infrastructure?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            From small office networks to enterprise data centers, we design and implement solutions that work.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Schedule Consultation</Button>
        </div>
      </div>

      <ServiceEnquiryDialog open={enquiryOpen} onOpenChange={setEnquiryOpen} service="Networking" />
    </PageLayout>
  );
}
