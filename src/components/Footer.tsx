import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Zap,
  Send, ArrowRight, MessageCircle, FileText, Calendar, HelpCircle, ChevronUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import logo from 'figma:asset/d79e087ccade84e327ecc062e4b708408c5458ad.png';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickActions = [
    { 
      icon: MessageCircle, 
      label: 'Live Chat', 
      description: 'Chat with our team',
      action: () => console.log('Open chat'),
    },
    { 
      icon: Calendar, 
      label: 'Book Meeting', 
      description: 'Schedule a consultation',
      link: '/contact',
    },
    { 
      icon: FileText, 
      label: 'Get Quote', 
      description: 'Request pricing',
      link: '/contact',
    },
    { 
      icon: HelpCircle, 
      label: 'Support', 
      description: '24/7 assistance',
      link: '/contact',
    },
  ];

  const footerLinks = {
    'Core Services': [
      { name: 'POS Solutions', path: '/services/pos-solutions' },
      { name: 'Web Development', path: '/services/web-development' },
      { name: 'App Development', path: '/services/app-development' },
      { name: 'Graphic Design', path: '/services/graphic-design' },
      { name: 'View All Services', path: '/services' },
    ],
    'Infrastructure': [
      { name: 'Networking', path: '/services/networking' },
      { name: 'Telecommunications', path: '/services/telecommunications' },
      { name: 'Credit Card Services', path: '/services/credit-card' },
      { name: 'Mobile Money Services', path: '/services/mobile-money' },
      { name: 'Technical Support', path: '/services/support' },
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'Contact', path: '/contact' },
      { name: 'Case Studies', path: '/case-studies' },
    ],
    'Get Started': [
      { name: 'Request Quote', path: '/contact' },
      { name: 'Schedule Demo', path: '/contact' },
      { name: 'Free Consultation', path: '/contact' },
      { name: 'Support Portal', path: '/services/support' },
      { name: 'Partner With Us', path: '/contact' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: MessageCircle, href: 'https://wa.me/27605553501', label: 'WhatsApp', color: 'hover:bg-green-600' },
  ];

  const contactInfo = [
    { icon: Phone, text: '060 555 3501', link: 'tel:0605553501' },
    { icon: Mail, text: 'info@roxtonenterprise.co.za', link: 'mailto:info@roxtonenterprise.co.za' },
    { icon: MapPin, text: 'Alberton, Gauteng, 1449', link: '#' },
  ];

  return (
    <footer className="relative bg-black text-white overflow-hidden border-t border-white/10">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 tech-grid" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse opacity-10" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10">
        {/* Quick Actions Bar */}
        <div className="border-b border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl sm:text-3xl mb-2">How Can We Help You?</h3>
              <p className="text-gray-400">Choose a quick action below to get started</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {action.link ? (
                    <Link to={action.link}>
                      <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white transition-all duration-500 hover:bg-white/10 cursor-pointer h-full hover:shadow-lg hover:shadow-white/5 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                            <action.icon className="w-6 h-6 text-black" />
                          </div>
                          <h4 className="mb-1">{action.label}</h4>
                          <p className="text-sm text-gray-400">{action.description}</p>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div 
                      onClick={action.action}
                      className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white transition-all duration-500 hover:bg-white/10 cursor-pointer h-full hover:shadow-lg hover:shadow-white/5 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                          <action.icon className="w-6 h-6 text-black" />
                        </div>
                        <h4 className="mb-1">{action.label}</h4>
                        <p className="text-sm text-gray-400">{action.description}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="border-y border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Years Experience', value: '15+' },
                { label: 'Projects Completed', value: '500+' },
                { label: 'Happy Clients', value: '200+' },
                { label: 'Support Availability', value: '24/7' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            {/* Brand & Newsletter - Takes up more space */}
            <div className="lg:col-span-4">
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={logo}
                  alt="Roxton Enterprises"
                  className="h-10 w-auto object-contain invert"
                />
              </motion.div>

              <motion.p
                className="text-sm text-gray-400 mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Empowering businesses with innovative technology solutions. 
                From cutting-edge POS systems to bespoke software development, 
                we transform ideas into digital reality.
              </motion.p>

              {/* Newsletter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6"
              >
                <h4 className="mb-3">
                  Subscribe to Our Newsletter
                </h4>
                <p className="text-sm text-gray-400 mb-4">
                  Get the latest updates, insights, and special offers delivered to your inbox.
                </p>
                <form onSubmit={handleSubscribe} className="relative">
                  {subscribed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/10 border border-white/30 rounded-xl p-4 flex items-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      <span className="text-sm">Thanks for subscribing!</span>
                    </motion.div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-white hover:bg-white/10 transition-all"
                        required
                      />
                      <Button 
                        type="submit"
                        className="bg-white text-black hover:bg-gray-200 shrink-0 transition-all duration-300"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                className="space-y-3 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {contactInfo.map((info) => (
                  <a
                    key={info.text}
                    href={info.link}
                    className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-all duration-300 group"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                      <info.icon className="w-4 h-4 text-white group-hover:text-black transition-colors" />
                    </div>
                    {info.text}
                  </a>
                ))}
              </motion.div>

              {/* Social Links */}
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-11 h-11 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center hover:text-white transition-all duration-300 border border-white/10 ${social.color}`}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  >
                    <h4 className="mb-5">
                      {category}
                    </h4>
                    <ul className="space-y-3">
                      {links.map((link) => (
                        <li key={link.name}>
                          <Link
                            to={link.path}
                            className="text-sm text-gray-400 hover:text-white transition-all duration-300 inline-flex items-center gap-2 group"
                          >
                            <span className="w-0 h-px bg-white group-hover:w-4 transition-all duration-300" />
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Trusted Technologies */}
          <motion.div
            className="py-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center mb-6">
              <p className="text-sm text-gray-400 mb-4">Trusted Technologies & Partners</p>
              <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8">
                {['React', 'Node.js', 'TypeScript', 'Tailwind', 'AWS', 'Docker'].map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 cursor-default"
                  >
                    <span className="text-sm text-gray-300">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            className="pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <div className="text-center lg:text-left">
                <p className="text-sm text-gray-400 mb-2">
                  © 2025 Roxton Enterprises. All rights reserved.
                </p>
                <p className="text-xs text-gray-500">
                  Innovative Technology Solutions | Based in Alberton, South Africa
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-6">
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Sitemap
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  onClick={scrollToTop}
                  className="w-11 h-11 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 border border-white/20"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Back to top"
                >
                  <ChevronUp className="w-5 h-5" />
                </motion.button>
                <Link to="/contact">
                  <Button 
                    className="bg-white text-black hover:bg-gray-200 hover:shadow-lg hover:shadow-white/20 transition-all duration-300 group"
                  >
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
