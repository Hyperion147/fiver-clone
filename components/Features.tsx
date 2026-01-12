"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  UserCheck,
  Shield,
  Zap,
  Award,
  MessageSquare,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Student Profiles",
    description:
      "Students can create comprehensive profiles showcasing their skills, projects, and achievements without revealing contact details.",
    // Kept simplifed for brevity as these will be overridden by classname changes in render usually, or we change usage below
    color: "from-primary to-primary",
    glowColor: "var(--primary)",
  },
  {
    icon: UserCheck,
    title: "Verified Recruiters",
    description:
      "All recruiters are verified to ensure a safe and professional environment for students to connect with opportunities.",
    color: "from-primary to-primary",
    glowColor: "var(--primary)",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Your contact information stays private until you choose to share it. We prioritize student safety and data protection.",
    color: "from-primary to-primary",
    glowColor: "var(--primary)",
  },
  {
    icon: Zap,
    title: "Quick Matching",
    description:
      "Our smart algorithm matches students with relevant opportunities based on skills, interests, and career goals.",
    color: "from-primary to-primary",
    glowColor: "var(--primary)",
  },
  {
    icon: Award,
    title: "Skill Showcase",
    description:
      "Highlight your expertise, certifications, and portfolio projects to stand out to potential recruiters.",
    color: "from-primary to-primary",
    glowColor: "var(--primary)",
  },
  {
    icon: MessageSquare,
    title: "Secure Messaging",
    description:
      "Communicate with recruiters through our secure platform without exposing personal contact information.",
    color: "from-primary to-primary",
    glowColor: "var(--primary)",
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section ref={ref} id="features" className="relative py-30 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--primary),transparent_50%)] opacity-5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,var(--secondary),transparent_50%)] opacity-5" />
      </div>

      {/* Floating Orbs */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-md blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-md blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/30 backdrop-blur-sm rounded-md mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Premium Features
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Why Choose <span className="text-primary">StudentHub</span>?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A platform designed with students and recruiters in mind, offering
            powerful features to connect talent with opportunity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative"
            >
              {/* Glow Effect */}
              <motion.div
                className="absolute -inset-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
              />

              {/* Card */}
              <div className="relative h-full bg-card/80 backdrop-blur-xl p-8 rounded-md shadow-md border border-border/50 overflow-hidden transition-all duration-500 group-hover:border-primary/50">
                {/* Gradient Background on Hover */}
                <motion.div
                  className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={false}
                />

                <div className="relative z-10 group">
                  {/* Icon Container */}
                  <motion.div
                    className={`w-16 h-16 rounded-md bg-primary flex items-center justify-center mb-6 shadow-lg relative overflow-hidden`}
                  >
                    {/* Icon Glow */}
                    <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-colors duration-300" />
                    <feature.icon className="w-8 h-8 text-white relative z-10" />

                    {/* Shine Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                    />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {feature.description}
                  </p>

                  {/* Hover Arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="mt-6 flex items-center gap-2 text-primary font-semibold text-sm"
                  >
                    <span>Learn more</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>

                {/* Decorative Corner Element */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-secondary/30 rounded-md blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
