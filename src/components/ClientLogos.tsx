import { motion } from 'motion/react';

export function ClientLogos() {
  // Mock client logos - in a real app, these would be actual logo images
  const clients = [
    { name: 'TechCorp', color: 'from-blue-600 to-cyan-600' },
    { name: 'RetailPro', color: 'from-purple-600 to-pink-600' },
    { name: 'CloudServe', color: 'from-green-600 to-emerald-600' },
    { name: 'DataFlow', color: 'from-orange-600 to-red-600' },
    { name: 'NextGen', color: 'from-indigo-600 to-purple-600' },
    { name: 'SmartPOS', color: 'from-pink-600 to-rose-600' },
  ];

  return (
    <section className="py-16 bg-white border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-foreground/60 mb-2">Trusted by Leading Brands</p>
          <h3 className="text-2xl">Our Valued Clients</h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center"
            >
              <div className={`w-32 h-16 bg-gradient-to-r ${client.color} rounded-xl flex items-center justify-center text-white opacity-70 hover:opacity-100 transition-opacity duration-300`}>
                <span className="text-sm">{client.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
