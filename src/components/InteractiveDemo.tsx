import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monitor, Smartphone, Tablet, Code, Eye, Zap } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function InteractiveDemo() {
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeFeature, setActiveFeature] = useState(0);

  const devices = [
    { id: 'desktop' as const, icon: Monitor, label: 'Desktop' },
    { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
    { id: 'mobile' as const, icon: Smartphone, label: 'Mobile' },
  ];

  const features = [
    {
      icon: Code,
      title: 'Clean Code Architecture',
      description: 'Maintainable, scalable, and well-documented codebase',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Eye,
      title: 'Intuitive UI/UX',
      description: 'Beautiful interfaces designed for optimal user experience',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Zap,
      title: 'Lightning Performance',
      description: 'Optimized for speed with sub-second load times',
      color: 'from-yellow-600 to-orange-600',
    },
  ];

  const getDeviceSize = () => {
    switch (selectedDevice) {
      case 'mobile':
        return { width: 'w-64', height: 'h-96' };
      case 'tablet':
        return { width: 'w-80', height: 'h-96' };
      default:
        return { width: 'w-full', height: 'h-96' };
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Experience Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Solutions</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            See how our applications work across all devices with pixel-perfect responsiveness
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Device Selector */}
          <div className="flex justify-center gap-4 mb-8">
            {devices.map((device) => (
              <Button
                key={device.id}
                onClick={() => setSelectedDevice(device.id)}
                variant={selectedDevice === device.id ? 'default' : 'outline'}
                className={`${
                  selectedDevice === device.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                    : ''
                }`}
              >
                <device.icon className="w-4 h-4 mr-2" />
                {device.label}
              </Button>
            ))}
          </div>

          {/* Device Preview */}
          <div className="flex justify-center mb-12">
            <motion.div
              className="relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDevice}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`${getDeviceSize().width} ${getDeviceSize().height} mx-auto`}
                >
                  <Card className="h-full p-8 relative overflow-hidden border-2 border-blue-600/30 bg-gradient-to-br from-white to-blue-50/50">
                    {/* Simulated screen content */}
                    <div className="space-y-4">
                      <div className="h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg animate-gradient" />
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded w-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                        <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" style={{ animationDelay: '0.2s' }} />
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <div className="h-20 bg-blue-100 rounded-lg" />
                        <div className="h-20 bg-purple-100 rounded-lg" />
                      </div>
                    </div>

                    {/* Animated corner accent */}
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-bl-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </Card>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setActiveFeature(index)}
              >
                <Card className={`p-6 h-full transition-all duration-300 border-2 ${
                  activeFeature === index 
                    ? 'border-blue-600/50 shadow-xl' 
                    : 'border-border hover:border-blue-600/30'
                }`}>
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-foreground/70">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
