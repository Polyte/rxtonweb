import { motion } from 'motion/react';
import { Phone, Headphones, Radio, MessageSquare, Video, Users, Globe, Wifi } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function TelecommunicationsPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    { icon: Phone, title: 'VoIP Systems', description: 'Cost-effective cloud-based phone systems' },
    { icon: Headphones, title: 'Call Centers', description: 'Advanced call center solutions with analytics' },
    { icon: Radio, title: 'Unified Communications', description: 'Voice, video, and messaging in one platform' },
    { icon: MessageSquare, title: 'Business SMS', description: 'Bulk SMS and automated messaging' },
    { icon: Video, title: 'Video Conferencing', description: 'HD video calls and virtual meetings' },
    { icon: Users, title: 'Team Collaboration', description: 'Integrated team communication tools' },
    { icon: Globe, title: 'Global Calling', description: 'International calling at local rates' },
    { icon: Wifi, title: 'Mobile Integration', description: 'Seamless mobile and desktop integration' },
  ];

  return (
    <PageLayout 
      title="Telecommunications" 
      subtitle="Modern communication solutions for modern businesses"
      videoUrl="https://videos.pexels.com/video-files/5711568/5711568-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl mb-6">Stay Connected</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Advanced telecommunications solutions that keep your team connected and productive.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Get Started</Button>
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
          <h2 className="text-3xl mb-4">Upgrade Your Business Communications</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Switch to modern VoIP and save up to 60% on your phone bills.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Request Demo</Button>
        </div>
      </div>

      <ServiceEnquiryDialog open={enquiryOpen} onOpenChange={setEnquiryOpen} service="Telecommunications" />
    </PageLayout>
  );
}
