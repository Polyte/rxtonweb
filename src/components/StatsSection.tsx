import { motion } from 'motion/react';
import { TrendingUp, Users, Award, Clock } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: '500+',
      label: 'Happy Clients',
      description: 'Businesses transformed',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Award,
      value: '1000+',
      label: 'Projects Delivered',
      description: 'Successfully completed',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: TrendingUp,
      value: '98%',
      label: 'Client Satisfaction',
      description: 'Rating from reviews',
      color: 'from-green-600 to-emerald-600',
    },
    {
      icon: Clock,
      value: '15+',
      label: 'Years Experience',
      description: 'Industry expertise',
      color: 'from-orange-600 to-red-600',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 text-white">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Results that speak for themselves
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6 border border-white/20"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <stat.icon className="w-10 h-10 text-white" />
              </motion.div>
              
              <div className="text-5xl lg:text-6xl mb-2 text-white">
                {stat.value === '500+' && <AnimatedCounter end={500} suffix="+" />}
                {stat.value === '1000+' && <AnimatedCounter end={1000} suffix="+" />}
                {stat.value === '98%' && <AnimatedCounter end={98} suffix="%" />}
                {stat.value === '15+' && <AnimatedCounter end={15} suffix="+" />}
              </div>
              
              <h3 className="text-xl mb-2 text-white">{stat.label}</h3>
              <p className="text-white/80">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
