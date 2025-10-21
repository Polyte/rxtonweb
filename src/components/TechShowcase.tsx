import { motion } from 'motion/react';
import { Code2, Database, Cloud, Shield, Cpu, Network } from 'lucide-react';
import { Card } from './ui/card';

export function TechShowcase() {
  const technologies = [
    {
      icon: Code2,
      name: 'React & TypeScript',
      description: 'Modern frontend development',
      level: 95,
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Database,
      name: 'PostgreSQL & MongoDB',
      description: 'Robust database solutions',
      level: 90,
      color: 'from-green-600 to-emerald-600',
    },
    {
      icon: Cloud,
      name: 'AWS & Azure',
      description: 'Cloud infrastructure',
      level: 88,
      color: 'from-orange-600 to-red-600',
    },
    {
      icon: Shield,
      name: 'Cybersecurity',
      description: 'Enterprise-grade security',
      level: 92,
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Cpu,
      name: 'AI & Machine Learning',
      description: 'Intelligent automation',
      level: 85,
      color: 'from-indigo-600 to-blue-600',
    },
    {
      icon: Network,
      name: 'Microservices',
      description: 'Scalable architecture',
      level: 93,
      color: 'from-pink-600 to-rose-600',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-slate-950 text-white relative overflow-hidden">
      {/* Tech grid background */}
      <div className="absolute inset-0 tech-grid opacity-20" />
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-600/50 rounded-full mb-6"
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.3)',
                '0 0 40px rgba(59, 130, 246, 0.5)',
                '0 0 20px rgba(59, 130, 246, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-blue-400 text-sm">Technology Stack</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Powered by <span className="neon-blue">Cutting-Edge</span> Technology
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            We leverage the most advanced technologies to build exceptional solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-white/10 hover:border-white/30 transition-all duration-300 group scanline">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <tech.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg text-white mb-1">{tech.name}</h3>
                    <p className="text-sm text-gray-400">{tech.description}</p>
                  </div>
                </div>

                {/* Skill level bar */}
                <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${tech.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  />
                </div>
                <div className="text-right mt-2 text-sm text-gray-400">{tech.level}%</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
