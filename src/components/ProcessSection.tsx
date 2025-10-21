import { motion } from 'motion/react';
import { MessageSquare, Lightbulb, Code, Rocket } from 'lucide-react';
import { Card } from './ui/card';

export function ProcessSection() {
  const steps = [
    {
      icon: MessageSquare,
      title: 'Discovery',
      description: 'We meet with you to understand your business needs, challenges, and goals.',
      color: 'from-blue-600 to-cyan-600',
      step: '01',
    },
    {
      icon: Lightbulb,
      title: 'Strategy',
      description: 'Our team develops a customized solution strategy tailored to your requirements.',
      color: 'from-purple-600 to-pink-600',
      step: '02',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'We build and test your solution using cutting-edge technologies and best practices.',
      color: 'from-pink-600 to-red-600',
      step: '03',
    },
    {
      icon: Rocket,
      title: 'Launch & Support',
      description: 'We deploy your solution and provide ongoing support to ensure your success.',
      color: 'from-green-600 to-emerald-600',
      step: '04',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Process</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A proven methodology that delivers results every time
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-blue-600/30 group relative overflow-hidden">
                {/* Step Number Background */}
                <div className="absolute top-4 right-4 text-6xl opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  {step.step}
                </div>

                <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <div className="relative">
                  <div className="text-sm bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    Step {step.step}
                  </div>
                  <h3 className="text-xl mb-3">{step.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{step.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
