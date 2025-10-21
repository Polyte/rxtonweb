import { motion } from "motion/react";
import {
  Users,
  Award,
  Globe,
  Calendar,
  Shield,
  Zap,
  Code,
  CheckCircle,
  Wifi,
  Radio,
  Network,
  Share2,
  Satellite,
  Server,
  Database,
  HardDrive,
} from "lucide-react";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function AboutPage() {
  const values = [
    {
      icon: Network,
      title: "Enterprise Connectivity",
      description:
        "Connecting businesses across Africa through reliable, robust communication infrastructure and cutting-edge technology.",
    },
    {
      icon: Server,
      title: "Data Center Excellence",
      description:
        "Enterprise-grade server infrastructure with redundant systems, ensuring 99.9% uptime for mission-critical operations.",
    },
    {
      icon: Shield,
      title: "Security First",
      description:
        "Military-grade encryption and multi-layer security protocols ensure your data and communications are always protected.",
    },
    {
      icon: Zap,
      title: "Performance Optimized",
      description:
        "High-performance infrastructure designed for speed, reliability, and scalability to grow with your business.",
    },
  ];

  const milestones = [
    {
      year: "2009",
      title: "Founded in Alberton",
      description:
        "Started with a vision to connect African businesses through technology",
      icon: Calendar,
    },
    {
      year: "2012",
      title: "First Data Center",
      description:
        "Deployed our first enterprise data center with redundant power and cooling",
      icon: Server,
    },
    {
      year: "2016",
      title: "Expanded Across Africa",
      description:
        "Extended infrastructure to Nigeria, Kenya, and Ghana",
      icon: Globe,
    },
    {
      year: "2020",
      title: "Cloud Infrastructure",
      description:
        "Launched hybrid cloud solutions with edge computing capabilities",
      icon: Database,
    },
    {
      year: "2023",
      title: "5G & Edge Computing",
      description:
        "Deployed 5G infrastructure and edge computing nodes across major cities",
      icon: Radio,
    },
    {
      year: "2025",
      title: "Pan-African Network",
      description:
        "Connected 5 countries with high-speed, low-latency infrastructure",
      icon: Network,
    },
  ];

  const stats = [
    { value: "500+", label: "Connected Businesses", icon: Users },
    { value: "15+", label: "Years Experience", icon: Calendar },
    { value: "5", label: "Countries", icon: Globe },
    { value: "99.9%", label: "Network Uptime", icon: Award },
    { value: "24/7", label: "Monitoring", icon: Shield },
    { value: "10Gbps", label: "Network Capacity", icon: Zap },
  ];

  const achievements = [
    {
      title: "Best Infrastructure Provider",
      year: "2023",
      organization: "African Tech Awards",
    },
    {
      title: "Innovation in Network Infrastructure",
      year: "2022",
      organization: "South African Tech Association",
    },
    {
      title: "Top 10 Tech Infrastructure Companies",
      year: "2021",
      organization: "Tech Africa Review",
    },
  ];

  const differentiators = [
    {
      title: "Load Shedding Resilient",
      description:
        "UPS battery backup and redundant power systems ensure uptime during outages",
      icon: Zap,
    },
    {
      title: "Low-Latency Networks",
      description:
        "Optimized routing and edge computing for fast, responsive connections",
      icon: Network,
    },
    {
      title: "Enterprise Hardware",
      description:
        "Latest server technology with hot-swappable components and RAID storage",
      icon: HardDrive,
    },
    {
      title: "Scalable Solutions",
      description:
        "Infrastructure that grows with your business, from startup to enterprise",
      icon: CheckCircle,
    },
    {
      title: "Hybrid Cloud",
      description:
        "On-premise servers combined with cloud flexibility for optimal performance",
      icon: Satellite,
    },
    {
      title: "API Integration",
      description:
        "Easy integration with POS systems, payment gateways, and business software",
      icon: Code,
    },
  ];

  return (
    <div className="size-full bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden bg-neutral-950 dark:bg-black text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1753272691001-4d68806ac590?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByYWNrJTIwY2FiaW5ldHxlbnwxfHx8fDE3NjEwMzg1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Server infrastructure"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/80 to-neutral-950" />
        </div>
        <div className="absolute inset-0 tech-grid opacity-30" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl mb-6 tracking-tight"
          >
            Connecting Africa
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl sm:text-3xl lg:text-4xl mb-8 text-white/80 tracking-tight"
          >
            Through Communication Technology
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto"
          >
            Based in Alberton, South Africa, we're building the digital infrastructure 
            that connects African businesses, communities, and innovation hubs.
          </motion.p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-24 bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-8 tracking-tight">
                Bridging the Digital Divide
              </h2>
              <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  Founded in 2009 in Alberton, Gauteng, Roxton Enterprises started with 
                  a mission to connect every African business to the digital economy 
                  through reliable, affordable communication infrastructure.
                </p>
                <p>
                  We saw African businesses struggling with unreliable internet, expensive 
                  international connectivity, and infrastructure not designed for African 
                  conditions like load shedding and remote locations.
                </p>
                <p>
                  Today, our fiber optic networks, satellite links, and enterprise server 
                  infrastructure connect over 500 businesses across South Africa, Nigeria, 
                  Kenya, Ghana, and Tanzania.
                </p>
                <p>
                  We're not just providing internet - we're building the digital highways 
                  that enable African businesses to communicate, collaborate, and compete 
                  globally while keeping data flowing within Africa.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl blur-3xl opacity-30" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1624965439943-09e0238644e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWJlciUyMG9wdGljJTIwbmV0d29yayUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxMDM4MjU3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fiber optic network infrastructure"
                className="relative rounded-2xl shadow-lg w-full h-auto border border-neutral-200/50 dark:border-neutral-800/50"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4 tracking-tight">
              Network Performance
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Enterprise-grade infrastructure delivering reliable results
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 text-center card-hover border-neutral-200/50 dark:border-neutral-800/50 bg-white dark:bg-neutral-900">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-neutral-900 dark:text-neutral-100" />
                  <div className="text-3xl mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {stat.label}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 tracking-tight">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Connecting Africa through reliable communication infrastructure
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 h-full card-hover border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                  <div className="w-14 h-14 bg-neutral-900 dark:bg-neutral-100 rounded-xl flex items-center justify-center mb-5">
                    <value.icon className="w-7 h-7 text-neutral-50 dark:text-neutral-900" />
                  </div>
                  <h3 className="text-xl mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Showcase */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl blur-3xl opacity-30" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1746893737268-81fe686e6a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwaW5mcmFzdHJ1Y3R1cmV8ZW58MXx8fHwxNzYwOTQxMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Data center infrastructure"
                className="relative rounded-2xl shadow-lg w-full h-auto border border-neutral-200/50 dark:border-neutral-800/50"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-8 tracking-tight">
                Enterprise-Grade Infrastructure
              </h2>
              <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  Our data centers and network infrastructure are built to enterprise 
                  standards with redundancy at every level. Multiple fiber routes, backup 
                  power systems, and real-time monitoring ensure your business stays connected.
                </p>
                <p>
                  From Johannesburg to Lagos, Nairobi to Accra, our network connects African 
                  business hubs with low-latency, high-bandwidth links that keep your operations 
                  running smoothly.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black dark:bg-white rounded-lg flex items-center justify-center shrink-0">
                      <Server className="w-6 h-6 text-white dark:text-black" />
                    </div>
                    <div>
                      <div className="text-xl">Tier 3+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Data Centers</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black dark:bg-white rounded-lg flex items-center justify-center shrink-0">
                      <Network className="w-6 h-6 text-white dark:text-black" />
                    </div>
                    <div>
                      <div className="text-xl">10,000km</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Fiber Network</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Server Infrastructure */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-8 tracking-tight">
                Cutting-Edge Server Technology
              </h2>
              <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  Our server cabinets house the latest enterprise hardware with hot-swappable 
                  components, RAID storage arrays, and redundant power supplies to ensure 
                  maximum uptime.
                </p>
                <p>
                  Every rack is monitored 24/7 with environmental sensors tracking temperature, 
                  humidity, and power consumption. Automated alerts ensure our team responds 
                  to any issues within minutes.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-black dark:text-white" />
                    <span className="text-sm">Hot-Swappable Components</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-black dark:text-white" />
                    <span className="text-sm">RAID Storage Arrays</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-black dark:text-white" />
                    <span className="text-sm">Redundant Power</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-black dark:text-white" />
                    <span className="text-sm">24/7 Monitoring</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 rounded-2xl blur-2xl opacity-50" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1548544027-1a96c4c24c7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NjEwMzg1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Server room infrastructure"
                className="relative rounded-2xl shadow-2xl w-full h-auto border border-gray-200 dark:border-gray-800"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 tracking-tight">
              Why Choose Our Network
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Infrastructure built specifically for African connectivity needs
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 h-full card-hover border-gray-200 dark:border-gray-800">
                  <item.icon className="w-10 h-10 text-black dark:text-white mb-4" />
                  <h3 className="text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 tracking-tight">
              Infrastructure Evolution
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              15+ years of building connectivity across Africa
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-300 dark:bg-gray-700 hidden lg:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -50 : 50,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="relative"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-black dark:bg-white rounded-xl flex items-center justify-center text-white dark:text-black shadow-lg shrink-0">
                      <milestone.icon className="w-8 h-8" />
                    </div>
                    <Card className="flex-1 p-6 card-hover border-gray-200 dark:border-gray-800">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl">
                          {milestone.title}
                        </h3>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {milestone.year}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {milestone.description}
                      </p>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4 tracking-tight">
              Industry Recognition
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 text-center card-hover border-gray-200 dark:border-gray-800">
                  <Award className="w-12 h-12 mx-auto mb-4 text-black dark:text-white" />
                  <h3 className="text-lg mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {achievement.organization}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {achievement.year}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
