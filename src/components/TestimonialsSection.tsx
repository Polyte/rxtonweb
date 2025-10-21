import { motion } from 'motion/react';
import { Star, MapPin, Quote } from 'lucide-react';
import { Card } from './ui/card';

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  location: string;
  image?: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Thabo Mabaso',
    role: 'CEO, Ubuntu Retail Chain',
    content:
      'Roxton Enterprises transformed our 15-store operation across Gauteng. The POS system handles our peak traffic beautifully, and the support team speaks our language - literally and figuratively.',
    rating: 5,
    location: 'Johannesburg, SA',
  },
  {
    name: 'Amara Okafor',
    role: 'CTO, Lagos Tech Solutions',
    content:
      'Working with Roxton was a game-changer for our fintech startup. They understand African tech challenges and built custom software that works offline-first. Brilliant team!',
    rating: 5,
    location: 'Lagos, Nigeria',
  },
  {
    name: 'Lethabo Molefe',
    role: 'Owner, The Braai Spot',
    content:
      'Our restaurant needed a system that could handle rush hours and load shedding. Roxton delivered both! The offline mode saved us during power outages.',
    rating: 5,
    location: 'Alberton, SA',
  },
  {
    name: 'Kwame Asante',
    role: 'Director, Accra Business Hub',
    content:
      'From concept to deployment in 6 weeks. Roxton understands African business needs and delivers enterprise-grade solutions at fair prices.',
    rating: 5,
    location: 'Accra, Ghana',
  },
  {
    name: 'Sarah van der Merwe',
    role: 'Manager, Cape Tech Hub',
    content:
      'The web development team at Roxton exceeded our expectations. Modern design, lightning fast, and they delivered ahead of schedule.',
    rating: 5,
    location: 'Cape Town, SA',
  },
  {
    name: 'David Okonkwo',
    role: 'COO, Nigerian Logistics Co.',
    content:
      'Their mobile app development service was outstanding. The app works perfectly even with poor network connectivity - crucial for our business.',
    rating: 5,
    location: 'Abuja, Nigeria',
  },
];

interface TestimonialsSectionProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  variant?: 'light' | 'dark';
}

export function TestimonialsSection({
  title = 'What African Leaders Say',
  subtitle = 'Hear from businesses across Africa that we\'ve helped transform',
  limit,
  variant = 'light',
}: TestimonialsSectionProps) {
  const displayedTestimonials = limit ? testimonials.slice(0, limit) : testimonials;
  const bgClass = variant === 'dark' ? 'bg-neutral-950 text-white' : 'bg-white';
  const textClass = variant === 'dark' ? 'text-white/80' : 'text-gray-600';

  return (
    <section className={`py-20 lg:py-32 ${bgClass}`} id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            {title}
          </h2>
          <p className={`text-lg ${textClass} max-w-2xl mx-auto`}>
            {subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >
              <Card className={`p-6 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-black/20 dark:hover:border-white/20 ${variant === 'dark' ? 'bg-neutral-900 border-neutral-800' : ''}`}>
                <Quote className={`w-10 h-10 mb-4 ${variant === 'dark' ? 'text-white/20' : 'text-black/10'}`} />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>

                <p className={`mb-6 italic leading-relaxed ${variant === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-200 dark:border-neutral-800">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-600 to-yellow-600 flex items-center justify-center text-white shrink-0">
                    {testimonial.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <div className={variant === 'dark' ? 'text-white' : 'text-gray-900'}>
                      {testimonial.name}
                    </div>
                    <div className={`text-xs ${variant === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-orange-600 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
