import { motion } from 'motion/react';
import { Shield, Zap, Users, Award, Code, HeadphonesIcon } from 'lucide-react';
import { Card } from './ui/card';

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Your data is protected with military-grade encryption and compliance with international security standards.',
      benefits: ['ISO 27001 Certified', 'GDPR Compliant', 'Regular Security Audits'],
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Zap,
      title: 'Lightning-Fast Performance',
      description: 'Optimized architecture ensures your systems run at peak performance, even during high-traffic periods.',
      benefits: ['99.9% Uptime SLA', 'Sub-second Response', 'Auto-scaling Infrastructure'],
      color: 'from-yellow-600 to-orange-600',
    },
    {
      icon: Users,
      title: 'Dedicated Support Team',
      description: '24/7 expert support from a team that genuinely cares about your success and business goals.',
      benefits: ['24/7 Live Support', 'Dedicated Account Manager', 'Priority Response'],
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Award,
      title: 'Proven Track Record',
      description: 'Over 15 years of delivering successful projects across multiple industries and business sizes.',
      benefits: ['500+ Happy Clients', '1000+ Projects', '98% Satisfaction Rate'],
      color: 'from-green-600 to-emerald-600',
    },
    {
      icon: Code,
      title: 'Cutting-Edge Technology',
      description: 'We use the latest technologies and frameworks to build future-proof solutions that scale with your business.',
      benefits: ['Modern Tech Stack', 'Continuous Updates', 'Innovation First'],
      color: 'from-indigo-600 to-purple-600',
    },
    {
      icon: HeadphonesIcon,
      title: 'Comprehensive Training',
      description: 'We don\'t just deliver software - we ensure your team is fully trained and confident using it.',
      benefits: ['On-site Training', 'Video Tutorials', 'Documentation'],
      color: 'from-pink-600 to-red-600',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Why Choose <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Roxton Enterprises</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            We go above and beyond to ensure your success with comprehensive solutions and unmatched support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-blue-600/30 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${reason.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <reason.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl mb-3">{reason.title}</h3>
                <p className="text-foreground/70 mb-6 leading-relaxed">{reason.description}</p>
                
                <ul className="space-y-2">
                  {reason.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
