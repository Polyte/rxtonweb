import { motion } from 'motion/react';
import { 
  TrendingUp, Users, Zap, Clock, CheckCircle, ArrowRight,
  DollarSign, Target, BarChart, Award
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      company: 'Ubuntu Retail Stores',
      industry: 'Multi-Store Retail Chain',
      location: 'Johannesburg, South Africa',
      challenge: 'Managing inventory across 15 locations with real-time visibility',
      solution: 'Cloud-based POS with real-time sync and centralized inventory management',
      results: [
        { metric: '40%', label: 'Reduction in stock discrepancies' },
        { metric: '25%', label: 'Faster checkout times' },
        { metric: '60%', label: 'Improved inventory accuracy' },
        { metric: 'R250k', label: 'Monthly cost savings' },
      ],
      testimonial: {
        quote: 'Roxton Enterprises transformed our entire operation. We can now track inventory in real-time across all stores, and our customers love the faster checkout experience.',
        author: 'Thabo Mabaso',
        role: 'CEO, Ubuntu Retail Stores',
      },
      image: 'https://images.unsplash.com/photo-1708618900217-a82bb87bffc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3MlMjBzeXN0ZW0lMjBzcGVlZHBvaW50JTIwbWFjaGluZSUyMHBheW1lbnQlMjB0ZXJtaW5hbHxlbnwxfHx8fDE3NjEwNzcyMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      services: ['POS Solutions', 'Cloud Infrastructure', '24/7 Support'],
      timeline: '6 weeks',
      featured: true,
    },
    {
      company: 'Jozi Eats Restaurant Group',
      industry: 'Hospitality & Food Service',
      location: 'Johannesburg & Pretoria',
      challenge: 'Load shedding disrupting operations and losing sales during power outages',
      solution: 'Offline-first POS system with battery backup and mobile ordering integration',
      results: [
        { metric: 'Zero', label: 'Downtime during outages' },
        { metric: '35%', label: 'Increase in mobile orders' },
        { metric: '50%', label: 'Faster table turnover' },
        { metric: '99.9%', label: 'System uptime achieved' },
      ],
      testimonial: {
        quote: 'Load shedding was killing our business. Now we keep selling even when the lights go out. The offline mode is a game-changer.',
        author: 'Lethabo Molefe',
        role: 'Owner, Jozi Eats',
      },
      image: 'https://images.unsplash.com/photo-1658282513806-fde34e4fed90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwcG9zJTIwcGF5bWVudCUyMHRlcm1pbmFsJTIwY2FzaGllcnxlbnwxfHx8fDE3NjEwNzc4Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      services: ['POS Solutions', 'Mobile Integration', 'Offline Systems'],
      timeline: '4 weeks',
      featured: false,
    },
    {
      company: 'African Innovations Ltd',
      industry: 'Fintech Startup',
      location: 'Lagos, Nigeria',
      challenge: 'Building an MVP for mobile banking with limited budget and tight deadline',
      solution: 'Custom fintech platform with mobile money integration and offline capabilities',
      results: [
        { metric: '10,000', label: 'Users in first month' },
        { metric: '6 weeks', label: 'From concept to launch' },
        { metric: 'R2M', label: 'Transaction volume (Month 1)' },
        { metric: '4.8/5', label: 'App Store rating' },
      ],
      testimonial: {
        quote: 'They understood our African market challenges and built software that works perfectly even with poor connectivity. Brilliant team!',
        author: 'Amara Okafor',
        role: 'CTO, African Innovations',
      },
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nJTIwc2NyZWVuc3xlbnwxfHx8fDE3NjEwNzY2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      services: ['App Development', 'API Integration', 'Consulting'],
      timeline: '6 weeks',
      featured: false,
    },
    {
      company: 'Cape Tech Hub',
      industry: 'Co-Working & Innovation Space',
      location: 'Cape Town, South Africa',
      challenge: 'Needed a modern website that showcases their facilities and attracts startups',
      solution: 'Custom-designed responsive website with booking system and virtual tours',
      results: [
        { metric: '300%', label: 'Increase in inquiries' },
        { metric: '85%', label: 'Faster page load times' },
        { metric: 'Page 1', label: 'Google ranking achieved' },
        { metric: '50+', label: 'New members onboarded' },
      ],
      testimonial: {
        quote: 'The team exceeded our expectations. Modern design, lightning fast, and they delivered ahead of schedule.',
        author: 'Sarah van der Merwe',
        role: 'Manager, Cape Tech Hub',
      },
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=600&fit=crop',
      services: ['Web Development', 'SEO', 'Graphic Design'],
      timeline: '3 weeks',
      featured: false,
    },
    {
      company: 'Nigerian Logistics Co',
      industry: 'Transportation & Logistics',
      location: 'Abuja, Nigeria',
      challenge: 'Fleet tracking and route optimization with poor network connectivity',
      solution: 'Mobile app with offline-first architecture and GPS tracking',
      results: [
        { metric: '45%', label: 'Reduction in fuel costs' },
        { metric: '30%', label: 'More deliveries per day' },
        { metric: '95%', label: 'On-time delivery rate' },
        { metric: 'R800k', label: 'Yearly cost savings' },
      ],
      testimonial: {
        quote: 'The app works perfectly even with poor network - crucial for our business. Outstanding service.',
        author: 'David Okonkwo',
        role: 'COO, Nigerian Logistics Co',
      },
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop',
      services: ['Mobile Development', 'GPS Integration', 'Cloud Services'],
      timeline: '8 weeks',
      featured: false,
    },
    {
      company: 'Accra Business Hub',
      industry: 'Enterprise Software',
      location: 'Accra, Ghana',
      challenge: 'Needed custom ERP system for multi-department coordination',
      solution: 'Bespoke enterprise software with role-based access and reporting',
      results: [
        { metric: '60%', label: 'Time saved on reporting' },
        { metric: '100%', label: 'Process automation' },
        { metric: '40%', label: 'Faster decision making' },
        { metric: 'ROI: 280%', label: 'in first year' },
      ],
      testimonial: {
        quote: 'From concept to deployment in 6 weeks. Enterprise-grade solution at fair prices.',
        author: 'Kwame Asante',
        role: 'Director, Accra Business Hub',
      },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
      services: ['Software Development', 'System Integration', 'Training'],
      timeline: '6 weeks',
      featured: false,
    },
  ];

  const industries = [
    { name: 'All Industries', count: 24, icon: Target },
    { name: 'Retail', count: 8, icon: Users },
    { name: 'Hospitality', count: 6, icon: Award },
    { name: 'Fintech', count: 5, icon: DollarSign },
    { name: 'Logistics', count: 3, icon: TrendingUp },
    { name: 'Enterprise', count: 2, icon: BarChart },
  ];

  return (
    <div className="size-full bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden bg-neutral-950 dark:bg-black text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&h=1080&fit=crop"
            alt="Success stories"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/80 to-neutral-950" />
        </div>
        <div className="absolute inset-0 tech-grid opacity-30" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20"
          >
            <Award className="w-4 h-4" />
            <span className="text-sm">Proven Results</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl mb-6 tracking-tight"
          >
            Success Stories
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto"
          >
            Real African businesses achieving real results with our technology solutions
          </motion.p>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="py-12 bg-white dark:bg-neutral-950 border-b border-gray-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {industries.map((industry, index) => (
              <motion.button
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-300 ${
                  index === 0
                    ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                    : 'bg-white dark:bg-neutral-900 border-gray-300 dark:border-neutral-700 hover:border-black dark:hover:border-white'
                }`}
              >
                <industry.icon className="w-4 h-4" />
                {industry.name}
                <span className="text-sm opacity-70">({industry.count})</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-white dark:from-neutral-950 dark:to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`overflow-hidden border-2 ${study.featured ? 'border-orange-500' : 'border-gray-200 dark:border-neutral-800'} hover:shadow-2xl transition-all duration-300`}>
                  {study.featured && (
                    <div className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white px-6 py-2 text-sm flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      Featured Success Story
                    </div>
                  )}
                  
                  <div className={`grid lg:grid-cols-${study.featured ? '2' : '5'} gap-0`}>
                    {/* Image */}
                    <div className={`relative ${study.featured ? '' : 'lg:col-span-2'} h-full min-h-[300px]`}>
                      <ImageWithFallback
                        src={study.image}
                        alt={study.company}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <h2 className="text-2xl lg:text-3xl text-white mb-2">
                          {study.company}
                        </h2>
                        <p className="text-white/80">{study.industry}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`p-8 lg:p-12 ${study.featured ? '' : 'lg:col-span-3'}`}>
                      <div className="flex flex-wrap items-center gap-3 mb-6">
                        {study.services.map((service) => (
                          <Badge key={service} variant="outline" className="border-orange-600 text-orange-600">
                            {service}
                          </Badge>
                        ))}
                        <Badge variant="secondary" className="bg-gray-100 dark:bg-neutral-800">
                          <Clock className="w-3 h-3 mr-1" />
                          {study.timeline}
                        </Badge>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div>
                          <h4 className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                            Challenge
                          </h4>
                          <p className="text-gray-700 dark:text-gray-300">
                            {study.challenge}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                            Solution
                          </h4>
                          <p className="text-gray-700 dark:text-gray-300">
                            {study.solution}
                          </p>
                        </div>
                      </div>

                      {/* Results */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                        {study.results.map((result, idx) => (
                          <div key={idx} className="text-center p-4 bg-gray-50 dark:bg-neutral-900 rounded-xl">
                            <div className="text-2xl lg:text-3xl text-orange-600 mb-1">
                              {result.metric}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              {result.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Testimonial */}
                      <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-neutral-800 dark:to-neutral-900 p-6 rounded-xl mb-6">
                        <p className="text-gray-700 dark:text-gray-300 italic mb-4">
                          "{study.testimonial.quote}"
                        </p>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-600 to-yellow-600 flex items-center justify-center text-white">
                            {study.testimonial.author.split(' ').map((n) => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-gray-900 dark:text-white">
                              {study.testimonial.author}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {study.testimonial.role}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Link to="/contact">
                        <Button className="w-full sm:w-auto bg-black dark:bg-white text-white dark:text-black hover:bg-black/90 dark:hover:bg-white/90 group">
                          Start Your Success Story
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
                Ready to Write Your Success Story?
              </h2>
              <p className="text-lg text-white/90 mb-10">
                Join hundreds of African businesses that have transformed their operations with our solutions
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-white text-orange-700 hover:bg-gray-100 px-8">
                  Get Started Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
