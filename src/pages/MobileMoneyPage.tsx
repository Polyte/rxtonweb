import { motion } from 'motion/react';
import { Smartphone, Wallet, Zap, Users, TrendingUp, Shield, Globe, CheckCircle } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function MobileMoneyPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    { icon: Smartphone, title: 'All Networks', description: 'MTN, Vodacom, Cell C, and Telkom' },
    { icon: Zap, title: 'Instant Settlement', description: 'Real-time payment confirmation' },
    { icon: Users, title: 'Wide Reach', description: 'Accept payments from millions of users' },
    { icon: TrendingUp, title: 'Boost Sales', description: 'Tap into the mobile money market' },
    { icon: Shield, title: 'Secure Transactions', description: 'Bank-level security and fraud protection' },
    { icon: Globe, title: 'Easy Integration', description: 'Simple API or POS integration' },
    { icon: Wallet, title: 'Low Fees', description: 'Competitive transaction rates' },
    { icon: CheckCircle, title: 'Reconciliation', description: 'Automatic transaction matching' },
  ];

  const networks = [
    { name: 'MTN Mobile Money', color: 'bg-yellow-500' },
    { name: 'Vodacom M-Pesa', color: 'bg-red-500' },
    { name: 'Cell C Cash', color: 'bg-purple-500' },
    { name: 'Telkom Pay', color: 'bg-blue-500' },
  ];

  return (
    <PageLayout 
      title="Mobile Money Services" 
      subtitle="Accept mobile payments from all major networks"
      videoUrl="https://videos.pexels.com/video-files/7579954/7579954-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl mb-6">Mobile Money Made Simple</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Start accepting mobile money payments from MTN, Vodacom, Cell C, and Telkom. Reach more customers, boost sales.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Start Accepting Mobile Money</Button>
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

        <div className="bg-secondary rounded-2xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Supported Networks</h2>
            <p className="text-muted-foreground">Accept payments from all major mobile money providers</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {networks.map((network, index) => (
              <motion.div
                key={network.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center card-hover">
                  <div className={`w-16 h-16 rounded-full ${network.color} mx-auto mb-4 opacity-20`} />
                  <h3 className="mb-1">{network.name}</h3>
                  <p className="text-sm text-muted-foreground">Supported</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Simple Pricing</h2>
            <p className="text-muted-foreground">Transparent rates with no hidden fees</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8">
              <h3 className="text-2xl mb-4">Standard</h3>
              <div className="text-4xl mb-2">3.5%</div>
              <p className="text-muted-foreground mb-6">per transaction</p>
              <ul className="space-y-3 mb-8">
                {[
                  'All mobile networks',
                  'Instant settlement',
                  'Email support',
                  'Basic reporting',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" variant="outline" onClick={() => setEnquiryOpen(true)}>Get Started</Button>
            </Card>
            <Card className="p-8 border-primary border-2">
              <div className="text-xs mb-4 text-primary">BEST VALUE</div>
              <h3 className="text-2xl mb-4">Premium</h3>
              <div className="text-4xl mb-2">2.9%</div>
              <p className="text-muted-foreground mb-6">per transaction</p>
              <ul className="space-y-3 mb-8">
                {[
                  'All mobile networks',
                  'Instant settlement',
                  'Priority support',
                  'Advanced reporting',
                  'API access',
                  'Dedicated account manager',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" onClick={() => setEnquiryOpen(true)}>Get Started</Button>
            </Card>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl mb-4">Ready to Go Mobile?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the mobile money revolution and start accepting payments today.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Start Today</Button>
        </div>
      </div>

      <ServiceEnquiryDialog open={enquiryOpen} onOpenChange={setEnquiryOpen} service="Mobile Money" />
    </PageLayout>
  );
}
