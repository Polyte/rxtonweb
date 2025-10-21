import { motion } from 'motion/react';
import { CreditCard, DollarSign, TrendingDown, Zap, Shield, Clock, Globe, CheckCircle } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function CreditCardPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const features = [
    { icon: CreditCard, title: 'All Card Types', description: 'Visa, Mastercard, American Express, and more' },
    { icon: TrendingDown, title: 'Competitive Rates', description: 'Industry-leading transaction fees' },
    { icon: Zap, title: 'Fast Settlement', description: 'Next business day funding' },
    { icon: Shield, title: 'PCI Compliant', description: 'Bank-grade security for all transactions' },
    { icon: Clock, title: '24/7 Processing', description: 'Accept payments around the clock' },
    { icon: Globe, title: 'Multi-Currency', description: 'Process international payments' },
    { icon: DollarSign, title: 'No Hidden Fees', description: 'Transparent pricing, no surprises' },
    { icon: CheckCircle, title: 'Easy Integration', description: 'Works with your existing POS' },
  ];

  return (
    <PageLayout 
      title="Credit Card Services" 
      subtitle="Complete merchant services for your business"
      videoUrl="https://videos.pexels.com/video-files/6963749/6963749-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl mb-6">Accept Cards, Grow Sales</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Start accepting credit and debit cards with our merchant services. Competitive rates, fast settlements, and expert support.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Apply Now</Button>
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
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl mb-4">Why Choose Our Merchant Services?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Competitive Rates</div>
                    <p className="text-sm text-muted-foreground">Industry-leading transaction fees</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Fast Approval</div>
                    <p className="text-sm text-muted-foreground">Get approved in 24-48 hours</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Quick Settlement</div>
                    <p className="text-sm text-muted-foreground">Funds in your account next business day</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">24/7 Support</div>
                    <p className="text-sm text-muted-foreground">Always here when you need us</p>
                  </div>
                </li>
              </ul>
            </div>
            <Card className="p-8">
              <h3 className="text-2xl mb-4">Get Started Today</h3>
              <p className="text-muted-foreground mb-6">Simple application process with comprehensive support.</p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">No Setup Fees</div>
                    <p className="text-sm text-muted-foreground">Get started with zero upfront costs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Competitive Transaction Fees</div>
                    <p className="text-sm text-muted-foreground">Industry-leading rates for your business</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Fast Settlement</div>
                    <p className="text-sm text-muted-foreground">Funds in your account next business day</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium mb-1">24/7 Support</div>
                    <p className="text-sm text-muted-foreground">Always available when you need us</p>
                  </div>
                </div>
              </div>
              <Button className="w-full mt-6" onClick={() => setEnquiryOpen(true)}>Apply Now</Button>
            </Card>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl mb-4">Ready to Accept Card Payments?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already accepting card payments with confidence.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">Get Started</Button>
        </div>
      </div>

      <ServiceEnquiryDialog open={enquiryOpen} onOpenChange={setEnquiryOpen} service="Credit Card Services" />
    </PageLayout>
  );
}
