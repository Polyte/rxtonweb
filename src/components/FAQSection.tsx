import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on complexity and requirements. A typical POS system implementation takes 2-4 weeks, while bespoke software projects range from 6-16 weeks. During our initial consultation, we provide a detailed project timeline with clear milestones and deliverables.',
    },
    {
      question: 'Do you offer ongoing support and maintenance?',
      answer: 'Yes! We provide comprehensive 24/7 support and maintenance packages for all our solutions. Our dedicated support team is always ready to assist with any issues, updates, or enhancements you may need. We also offer different support tiers to match your specific requirements and budget.',
    },
    {
      question: 'Can you integrate with our existing systems?',
      answer: 'Absolutely. Our system integration services ensure seamless compatibility with your existing infrastructure. We work with a wide range of platforms, databases, and third-party services. Our team conducts a thorough assessment of your current systems to create a tailored integration plan.',
    },
    {
      question: 'What industries do you serve?',
      answer: 'We serve clients across various industries including retail, hospitality, healthcare, logistics, manufacturing, and professional services. Our solutions are highly customizable to meet industry-specific needs, compliance requirements, and unique business workflows.',
    },
    {
      question: 'How much does a custom software solution cost?',
      answer: 'Pricing varies based on project scope, complexity, features, and timeline. We offer flexible pricing models including fixed-price projects, time and materials, and retainer arrangements. Contact us for a detailed quote tailored to your specific requirements.',
    },
    {
      question: 'What happens after the project is delivered?',
      answer: 'After delivery, we provide comprehensive training for your team, detailed documentation, and a warranty period. We remain available for ongoing support, updates, and future enhancements. Many of our clients continue to work with us on a long-term basis for continuous improvement and new features.',
    },
    {
      question: 'Do you offer cloud-based solutions?',
      answer: 'Yes, we specialize in cloud-based solutions using leading platforms like AWS and Azure. Cloud solutions offer scalability, accessibility, and cost-efficiency. We can also help you migrate existing systems to the cloud or implement hybrid cloud architectures.',
    },
    {
      question: 'How do you ensure data security?',
      answer: 'Security is our top priority. We implement enterprise-grade security measures including encryption, secure authentication, regular security audits, and compliance with international standards like ISO 27001 and GDPR. All our solutions are built with security best practices from the ground up.',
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
            Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Find answers to common questions about our services and processes
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <div
                className={`border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? 'border-blue-600/50 bg-blue-50/50'
                    : 'border-border bg-white hover:border-blue-600/30'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left group"
                >
                  <span className="text-lg pr-8">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-6 h-6 text-blue-600" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-foreground/70 leading-relaxed border-t border-border/50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
