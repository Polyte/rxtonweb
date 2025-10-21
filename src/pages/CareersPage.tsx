import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Heart,
  Users,
  TrendingUp,
  Award,
  Coffee,
  Laptop,
  Book,
  Lightbulb,
  ArrowRight,
  CheckCircle,
  Globe,
  Code,
  Headphones,
  Smartphone,
  Rocket,
  Zap,
  Target,
  Shield,
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { JobApplicationDialog } from "../components/JobApplicationDialog";
import { PageLayout } from "../components/PageLayout";

export default function CareersPage() {
  const [isApplicationDialogOpen, setIsApplicationDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<{
    title: string;
    location: string;
  } | null>(null);

  const handleApplyClick = (title: string, location: string) => {
    setSelectedJob({ title, location });
    setIsApplicationDialogOpen(true);
  };
  const openPositions = [
    {
      title: "Senior Full-Stack Developer",
      location: "Alberton, Gauteng (Hybrid)",
      type: "Full-time",
      salary: "R45k - R65k/month",
      description:
        "Build cutting-edge applications for modern businesses. Work with React, Node.js, and mobile technologies.",
      requirements: [
        "5+ years full-stack experience",
        "React & Node.js expertise",
        "Experience with PWAs",
        "Strong problem-solving skills",
      ],
      icon: Code,
    },
    {
      title: "Customer Success Manager",
      location: "Alberton, Gauteng",
      type: "Full-time",
      salary: "R25k - R35k/month",
      description:
        "Help businesses succeed with our technology solutions. Build lasting client relationships.",
      requirements: [
        "3+ years in customer success",
        "Excellent communication skills",
        "Multilingual abilities preferred",
        "Technical aptitude",
      ],
      icon: Users,
    },
    {
      title: "Technical Support Specialist",
      location: "Alberton, Gauteng",
      type: "Full-time",
      salary: "R18k - R28k/month",
      description:
        "Provide 24/7 support to clients. Work shifts including nights/weekends.",
      requirements: [
        "2+ years in tech support",
        "Problem-solving skills",
        "Patience and empathy",
        "Able to work shifts",
      ],
      icon: Headphones,
    },
    {
      title: "Mobile App Developer",
      location: "Remote (South Africa)",
      type: "Contract",
      salary: "R500 - R800/hour",
      description:
        "Build native mobile apps for Android and iOS with offline-first architecture.",
      requirements: [
        "React Native or Flutter",
        "Experience with offline storage",
        "Published apps on stores",
        "Portfolio required",
      ],
      icon: Smartphone,
    },
    {
      title: "Sales Executive",
      location: "Johannesburg & Pretoria",
      type: "Full-time + Commission",
      salary: "R20k base + uncapped commission",
      description:
        "Sell our POS and software solutions to retail and hospitality businesses.",
      requirements: [
        "Proven sales track record",
        "Own transport essential",
        "Knowledge of retail/hospitality",
        "Hunter mentality",
      ],
      icon: Briefcase,
    },
    {
      title: "Junior Developer (Internship)",
      location: "Alberton, Gauteng",
      type: "Internship (6 months)",
      salary: "R8k - R12k/month",
      description:
        "Learn from experienced developers. Perfect for recent graduates.",
      requirements: [
        "Computer Science degree/diploma",
        "Knowledge of JavaScript",
        "Passion for learning",
        "Available full-time",
      ],
      icon: Book,
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Medical Aid",
      description:
        "Full medical aid cover for you and your family",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description:
        "Clear career progression paths and mentorship",
    },
    {
      icon: Coffee,
      title: "Flexible Hours",
      description:
        "Work-life balance with flexible working arrangements",
    },
    {
      icon: Laptop,
      title: "Latest Tech",
      description: "MacBook Pro or choice of high-end laptop",
    },
    {
      icon: Book,
      title: "Learning Budget",
      description:
        "R10k/year for courses, books, and conferences",
    },
    {
      icon: Award,
      title: "Performance Bonus",
      description:
        "Quarterly bonuses based on company performance",
    },
    {
      icon: Users,
      title: "Team Building",
      description:
        "Regular team outings and annual company retreat",
    },
    {
      icon: Globe,
      title: "Remote Options",
      description: "Hybrid work model with remote flexibility",
    },
  ];

  const values = [
    {
      title: "Innovation First",
      description:
        "We succeed together as a team, pushing boundaries",
      icon: Rocket,
    },
    {
      title: "Technical Excellence",
      description:
        "Building world-class technology solutions",
      icon: Award,
    },
    {
      title: "Continuous Learning",
      description: "Always growing, always improving",
      icon: Lightbulb,
    },
    {
      title: "Customer First",
      description: "Our clients success is our success",
      icon: Target,
    },
  ];

  const perks = [
    "Monthly team lunches",
    "Unlimited coffee & snacks",
    "Standing desks",
    "Pet-friendly office",
    "Braai Friday once a month",
    "Birthday leave day",
    "Home office setup budget",
    "Gym membership subsidy",
    "Data & WiFi allowance",
    "Parking provided",
    "Study leave for exams",
    "Volunteer day off per quarter",
  ];

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <PageLayout
      title="Join Our Team"
      description="Build technology that empowers businesses. Work with a talented team solving real problems."
    >
      <div className="size-full">{/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden tech-grid">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20"
          style={{ opacity, scale }}
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-foreground/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/50 backdrop-blur-sm rounded-full mb-8 border border-border"
            >
              <Zap className="w-4 h-4" />
              <span className="text-sm">Join the Innovation Team</span>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl mb-6">
                Build the Future{" "}
                <span className="gradient-text block mt-2">
                  At Roxton Enterprise
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto"
            >
              Work with cutting-edge technology, solve complex challenges, and make a real impact on businesses across South Africa.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <Button
                size="lg"
                onClick={() => {
                  document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="button-glow group"
              >
                View Open Positions
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="group"
                >
                  Contact Us
                  <Globe className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Decorative gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* Why Join Us */}
      <section className="py-20 relative pattern-dots">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Why{" "}
              <span className="gradient-text">
                Roxton Enterprise
              </span>
              ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              More than just a job - it's a mission to transform business with technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <Card className="p-6 h-full card-hover border-gradient text-center group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <value.icon className="w-12 h-12 mx-auto mb-4 transition-smooth" />
                  </motion.div>
                  <h3 className="text-xl mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-secondary/30 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Benefits &{" "}
              <span className="gradient-text">
                Perks
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We take care of our team so they can take care of our clients
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full card-hover border-gradient group">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <benefit.icon className="w-10 h-10 mb-4 group-hover:scale-110 transition-smooth" />
                  </motion.div>
                  <h3 className="text-lg mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Perks Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8 border-gradient">
              <h3 className="text-2xl mb-6 text-center">
                And More...
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {perks.map((perk, index) => (
                  <motion.div
                    key={perk}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span className="text-sm">
                      {perk}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Open{" "}
              <span className="gradient-text">
                Positions
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Find your perfect role and start making an impact
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-6 h-full card-hover border-gradient group">
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      className="w-12 h-12 bg-foreground text-background rounded-xl flex items-center justify-center shrink-0"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <position.icon className="w-6 h-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-2">
                        {position.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          <MapPin className="w-3 h-3 mr-1" />
                          {position.location}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          <Clock className="w-3 h-3 mr-1" />
                          {position.type}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          <DollarSign className="w-3 h-3 mr-1" />
                          {position.salary}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    {position.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm mb-3 text-muted-foreground">
                      Key Requirements:
                    </h4>
                    <ul className="space-y-2">
                      {position.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    onClick={() =>
                      handleApplyClick(position.title, position.location)
                    }
                    className="w-full button-glow group"
                  >
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Card className="p-8 max-w-2xl mx-auto border-gradient">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 12 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Lightbulb className="w-12 h-12 mx-auto mb-4" />
              </motion.div>
              <h3 className="text-2xl mb-3">
                Don't See Your Role?
              </h3>
              <p className="text-muted-foreground mb-6">
                We're always looking for talented people. Send us your CV and let's chat about how you can contribute to our mission.
              </p>
              
              <div className="text-left space-y-4 mb-6 bg-secondary/50 p-6 rounded-lg">
                <div>
                  <p className="text-sm mb-2"><strong>Technician/Networking Engineer:</strong></p>
                  <p className="text-sm text-muted-foreground">Must have N+ & A+ or Cisco (Advantage), Reliable Vehicle</p>
                </div>
                <div className="section-divider" />
                <div>
                  <p className="text-sm mb-2"><strong>Web/Software Development:</strong></p>
                  <p className="text-sm text-muted-foreground">Must have HTML, CSS, JavaScript, React.js, C#, PHP. Passport (Advantageous) - in case you need to travel abroad</p>
                </div>
                <div className="section-divider" />
                <div>
                  <p className="text-sm mb-2"><strong>App Development:</strong></p>
                  <p className="text-sm text-muted-foreground">Must have Flutter, Android SDK Experience</p>
                </div>
              </div>

              <Button
                onClick={() =>
                  handleApplyClick("General Application", "Alberton, Gauteng")
                }
                size="lg"
                className="button-glow"
              >
                Send Your CV
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-20 bg-secondary/30 relative overflow-hidden tech-grid">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              Our Hiring{" "}
              <span className="gradient-text">
                Process
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Simple, transparent, and respectful of your time
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Apply",
                description:
                  "Submit your application via our contact form",
              },
              {
                step: "2",
                title: "Screen",
                description:
                  "Initial call to discuss your background (15 min)",
              },
              {
                step: "3",
                title: "Interview",
                description:
                  "Technical/role-specific interview (1-2 hours)",
              },
              {
                step: "4",
                title: "Offer",
                description:
                  "Decision within 48 hours, offer if successful",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-6 text-center card-hover border-gradient group relative overflow-hidden">
                  {/* Step number with animation */}
                  <motion.div 
                    className="w-12 h-12 mx-auto mb-4 bg-foreground text-background rounded-full flex items-center justify-center relative z-10"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <span className="text-xl">{phase.step}</span>
                  </motion.div>
                  
                  {/* Connecting line */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-12 left-[calc(50%+24px)] w-[calc(100%)] h-0.5 bg-border" />
                  )}
                  
                  <h3 className="text-lg mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {phase.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground max-w-2xl mx-auto">
              <strong className="text-foreground">Average time to hire:</strong> 1-2 weeks from application to offer. We respect your time and provide feedback at every stage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden border-t border-border pattern-dots">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-block mb-6"
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Rocket className="w-16 h-16 mx-auto" />
              </motion.div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6">
                Ready to Make an Impact?
              </h2>
              <p className="text-lg text-muted-foreground mb-10">
                Join our team and help build technology that transforms businesses across South Africa
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() =>
                    handleApplyClick("General Application", "Alberton, Gauteng")
                  }
                  size="lg"
                  className="button-glow group"
                >
                  Apply Today
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Link to="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                  >
                    Ask a Question
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Job Application Dialog */}
      <JobApplicationDialog
        open={isApplicationDialogOpen}
        onOpenChange={setIsApplicationDialogOpen}
        jobTitle={selectedJob?.title}
        jobLocation={selectedJob?.location}
      />
      </div>
    </PageLayout>
  );
}