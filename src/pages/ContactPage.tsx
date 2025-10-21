import { motion } from "motion/react";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  CheckCircle2,
  Globe,
  Navigation,
  Calendar,
  Users,
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { AfricanHeroSection } from "../components/AfricanHeroSection";
import { AfricanPattern } from "../components/AfricanPattern";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "060 555 3501",
        "Available during business hours",
      ],
      action: "Call Now",
      link: "tel:0605553501",
      gradient: "from-orange-600 to-amber-600",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      details: ["060 555 3501", "Quick response guaranteed"],
      action: "Chat on WhatsApp",
      link: "https://wa.me/27605553501",
      gradient: "from-green-600 to-emerald-600",
    },
    {
      icon: Mail,
      title: "Email",
      details: [
        "info@roxtonenterprises.co.za",
        "support@roxtonenterprise.co.za",
      ],
      action: "Send Email",
      link: "mailto:info@roxtonenterprises.co.za",
      gradient: "from-blue-600 to-cyan-600",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Alberton, Gauteng, 1449", "South Africa"],
      action: "Get Directions",
      link: "https://maps.google.com",
      gradient: "from-purple-600 to-pink-600",
    },
  ];

  const officeHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 5:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 1:00 PM" },
    {
      day: "Sunday",
      hours: "Closed (Emergency support available)",
    },
  ];

  const serviceAreas = [
    {
      region: "Gauteng",
      cities: [
        "Johannesburg",
        "Pretoria",
        "Alberton",
        "Kempton Park",
        "Sandton",
        "Midrand",
      ],
      icon: MapPin,
    },
    {
      region: "National",
      cities: [
        "Cape Town",
        "Durban",
        "Port Elizabeth",
        "Bloemfontein",
      ],
      icon: Navigation,
    },
    {
      region: "International",
      cities: [
        "Lagos, Nigeria",
        "Nairobi, Kenya",
        "Accra, Ghana",
      ],
      icon: Globe,
    },
  ];

  const faqs = [
    {
      q: "Do you offer free consultations?",
      a: "Yes! We offer free consultations for all businesses. We can visit you in Gauteng or chat via WhatsApp/video call.",
    },
    {
      q: "What are your response times?",
      a: "Phone/WhatsApp: Within 5 minutes during business hours. Email: Within 2 hours. Emergency support: Immediate for critical issues.",
    },
    {
      q: "Do you provide on-site support?",
      a: "Yes, we provide same-day on-site support in Gauteng. For other provinces, we offer remote support and can arrange visits within 48 hours.",
    },
    {
      q: "What languages do you support?",
      a: "English, Afrikaans, Zulu, Xhosa, Sotho, and Tswana. Our diverse team can communicate in the language you're most comfortable with.",
    },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      name: "Facebook",
      link: "#",
      color: "hover:bg-blue-600",
    },
    {
      icon: Twitter,
      name: "Twitter",
      link: "#",
      color: "hover:bg-sky-500",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      link: "#",
      color: "hover:bg-blue-700",
    },
    {
      icon: Instagram,
      name: "Instagram",
      link: "#",
      color: "hover:bg-pink-600",
    },
  ];

  return (
    <div className="size-full bg-black text-white">
      <AfricanHeroSection
        title="Get in Touch with"
        subtitle="Roxton Enterprises"
        description="Based in Alberton, serving businesses across Africa. Call us, WhatsApp us, or visit our office. We're here to help your business grow."
        ctaText="Call Us Now"
        ctaLink="tel:+27605553501"
        showStats={false}
      />

      {/* Contact Methods */}
      <section className="py-20 bg-black relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              Choose Your{" "}
              <span className="african-gradient-text">
                Preferred Method
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Multiple ways to reach us - pick what works best
              for you
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <method.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl mb-3">
                    {method.title}
                  </h3>
                  {method.details.map((detail) => (
                    <p
                      key={detail}
                      className="text-sm text-gray-600 mb-1"
                    >
                      {detail}
                    </p>
                  ))}
                  <a
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      className={`w-full mt-4 bg-gradient-to-r ${method.gradient} hover:shadow-xl transition-all duration-300`}
                    >
                      {method.action}
                    </Button>
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-black relative overflow-hidden">
        <AfricanPattern variant="modern" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 bg-white/90 backdrop-blur-sm border-2 border-orange-500/20">
                <h3 className="text-2xl sm:text-3xl mb-2">
                  Send Us a{" "}
                  <span className="african-gradient-text">
                    Message
                  </span>
                </h3>
                <p className="text-gray-600 mb-6">
                  Fill out the form and we'll get back to you
                  within 2 hours
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border-2 border-green-500 rounded-2xl p-8 text-center"
                  >
                    <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-600" />
                    <h4 className="text-2xl mb-2 text-green-800">
                      Thank You!
                    </h4>
                    <p className="text-green-700">
                      We've received your message and will
                      respond within 2 hours during business
                      hours.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="mt-1.5"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@company.com"
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+27 XX XXX XXXX"
                          className="mt-1.5"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="company">
                        Company Name
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="service">
                        Service Interested In *
                      </Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full mt-1.5 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">
                          Select a service
                        </option>
                        <option value="pos">POS System</option>
                        <option value="software">
                          Bespoke Software
                        </option>
                        <option value="integration">
                          System Integration
                        </option>
                        <option value="support">
                          Support & Maintenance
                        </option>
                        <option value="consultation">
                          Free Consultation
                        </option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell us about your business needs..."
                        rows={5}
                        className="mt-1.5"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 hover:shadow-2xl transition-all duration-300 group"
                    >
                      Send Message
                      <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>

            {/* Office Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Office Hours */}
              <Card className="p-8 bg-white/90 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl">Office Hours</h3>
                </div>
                <div className="space-y-3">
                  {officeHours.map((schedule) => (
                    <div
                      key={schedule.day}
                      className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0"
                    >
                      <span className="text-gray-700">
                        {schedule.day}
                      </span>
                      <span className="african-gradient-text">
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4 bg-orange-50 p-3 rounded-lg">
                  <strong>24/7 Emergency Support:</strong> For
                  existing clients with critical issues,
                  emergency support is available round the
                  clock.
                </p>
              </Card>

              {/* Service Areas */}
              <Card className="p-8 bg-white/90 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl">Service Areas</h3>
                </div>
                <div className="space-y-4">
                  {serviceAreas.map((area) => (
                    <div key={area.region}>
                      <div className="flex items-center gap-2 mb-2">
                        <area.icon className="w-5 h-5 text-orange-600" />
                        <h4 className="african-gradient-text">
                          {area.region}
                        </h4>
                      </div>
                      <p className="text-sm text-gray-600 pl-7">
                        {area.cities.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Social Media */}
              <Card className="p-8 bg-white/90 backdrop-blur-sm">
                <h3 className="text-2xl mb-6">
                  Connect With Us
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center transition-all duration-300 ${social.color} hover:text-white group`}
                    >
                      <social.icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}