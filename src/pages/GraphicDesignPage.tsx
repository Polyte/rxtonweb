import { motion } from 'motion/react';
import { Palette, Sparkles, Image, FileText, Package, Printer, Monitor, Share2 } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ServiceEnquiryDialog } from '../components/ServiceEnquiryDialog';
import { useState } from 'react';

export default function GraphicDesignPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const services = [
    {
      icon: Sparkles,
      title: 'Brand Identity',
      description: 'Complete brand packages including logos, color palettes, and style guides',
    },
    {
      icon: Image,
      title: 'Marketing Materials',
      description: 'Brochures, flyers, posters, and promotional graphics',
    },
    {
      icon: FileText,
      title: 'Business Stationery',
      description: 'Business cards, letterheads, envelopes, and invoices',
    },
    {
      icon: Package,
      title: 'Packaging Design',
      description: 'Product packaging that stands out on shelves',
    },
    {
      icon: Monitor,
      title: 'Digital Graphics',
      description: 'Social media graphics, web banners, and email templates',
    },
    {
      icon: Printer,
      title: 'Print Design',
      description: 'High-quality print-ready designs for all formats',
    },
    {
      icon: Share2,
      title: 'Social Media Assets',
      description: 'Consistent branding across all social platforms',
    },
    {
      icon: Palette,
      title: 'Illustrations',
      description: 'Custom illustrations and icon sets',
    },
  ];

  const portfolio = [
    { category: 'Brand Identity', projects: '150+' },
    { category: 'Marketing Materials', projects: '300+' },
    { category: 'Digital Graphics', projects: '500+' },
    { category: 'Print Design', projects: '200+' },
  ];

  return (
    <PageLayout
      title="Graphic Design Services"
      subtitle="Creative designs that bring your brand to life"
      videoUrl="https://videos.pexels.com/video-files/5717053/5717053-uhd_2560_1440_25fps.mp4"
    >
      <div className="container mx-auto px-4 py-16 space-y-24">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl mb-6">
            Design That Speaks
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            From logos to complete brand identities, we create visual experiences that capture attention and communicate your message.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">
              Start Your Project
            </Button>
            <Button size="lg" variant="outline">
              View Portfolio
            </Button>
          </div>
        </motion.div>

        {/* Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full card-hover">
                <service.icon className="w-10 h-10 mb-4 text-primary" />
                <h3 className="mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <div className="bg-secondary rounded-2xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Design Process</h2>
            <p className="text-muted-foreground">Quality designs delivered efficiently</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { num: '01', title: 'Brief', desc: 'Understand your vision' },
              { num: '02', title: 'Concepts', desc: 'Initial design ideas' },
              { num: '03', title: 'Refinement', desc: 'Perfect the details' },
              { num: '04', title: 'Delivery', desc: 'All files & formats' },
            ].map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-4 text-primary/30">{step.num}</div>
                <h3 className="mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Portfolio Stats */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Work</h2>
            <p className="text-muted-foreground">Trusted by businesses across South Africa</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {portfolio.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 text-center card-hover">
                  <div className="text-4xl mb-2">{item.projects}</div>
                  <p className="text-muted-foreground">{item.category}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Packages */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Design Packages</h2>
            <p className="text-muted-foreground">Flexible options for every budget</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: 'From R2,500',
                features: ['Logo design', '3 concepts', '2 revisions', 'Final files (PNG, JPG)'],
              },
              {
                name: 'Professional',
                price: 'From R8,500',
                popular: true,
                features: ['Complete brand identity', 'Logo + variations', 'Color palette', 'Typography guide', 'Business card design', 'All file formats', 'Unlimited revisions'],
              },
              {
                name: 'Enterprise',
                price: 'Custom Quote',
                features: ['Full brand package', 'Marketing materials', 'Social media templates', 'Brand guidelines', 'Print & digital', 'Dedicated designer', '12 months support'],
              },
            ].map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`p-8 h-full ${pkg.popular ? 'border-primary border-2' : ''}`}>
                  {pkg.popular && (
                    <div className="text-xs mb-4 text-primary">MOST POPULAR</div>
                  )}
                  <h3 className="text-2xl mb-2">{pkg.name}</h3>
                  <div className="text-3xl mb-6">{pkg.price}</div>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={pkg.popular ? 'default' : 'outline'}
                    onClick={() => setEnquiryOpen(true)}
                  >
                    Get Started
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <h2 className="text-3xl mb-4">Ready to Elevate Your Brand?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's create stunning visuals that make your business stand out.
          </p>
          <Button size="lg" onClick={() => setEnquiryOpen(true)} className="button-glow">
            Start Your Design Project
          </Button>
        </motion.div>
      </div>

      <ServiceEnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        service="Graphic Design"
      />
    </PageLayout>
  );
}
