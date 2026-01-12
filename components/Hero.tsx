"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Users,
  Briefcase,
  TrendingUp,
  Sparkles,
  Star,
} from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background with Gradient Mesh */}
      <div className="absolute inset-0 bg-background">
        {/* Radial Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--primary),transparent_50%)] opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,var(--secondary),transparent_50%)] opacity-20" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      {/* Floating Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-md blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-secondary/20 rounded-md blur-3xl"
      />

      {/* Floating Particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 100 - 50, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          className="absolute w-2 h-2 bg-primary/40 rounded-md"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto relative z-10 mt-15">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-5 py-1 bg-secondary/30 backdrop-blur-xl rounded-md border border-border/50 shadow-lg">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">
                Connecting Students & Recruiters
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground my-8 leading-[1.1]"
          >
            Your Gateway to{" "}
            <span className="relative inline-block">
              <span className="text-primary">Student Talent</span>
              {/* Underline decoration */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-2 left-0 right-0 h-1 bg-primary rounded-md origin-left"
              />
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-[1.4] font-light"
          >
            Empowering students to showcase their skills and recruiters to
            discover exceptional talent. Join the platform that{" "}
            <span className="font-semibold text-primary">bridges the gap</span>{" "}
            between education and opportunity.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10"
          >
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-primary text-white font-bold text-lg rounded-md shadow-xl overflow-hidden"
            >
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-primary/90"
                initial={{ x: "100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center gap-3">
                I'm a Student
                <ArrowRight className="w-6 h-6" />
              </span>
            </motion.button>

            <motion.button
              whileHover={{
                backgroundColor: "rgba(0, 0, 0, 0.05)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-card/80 backdrop-blur-xl text-primary font-bold text-lg rounded-md border-2 border-primary hover:border-primary transition-all shadow-lg"
            >
              I'm a Recruiter
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto mb-10"
          >
            {[
              { icon: Users, label: "Active Students", value: "10,000+" },
              { icon: Briefcase, label: "Recruiters", value: "500+" },
              { icon: TrendingUp, label: "Success Rate", value: "95%" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={floatingVariants}
                animate="animate"
                transition={{ delay: index * 0.2 }}
                className="relative group bg-card/80 backdrop-blur-xl p-8 rounded-md border border-border/50 shadow-xl transition-all duration-300"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-secondary/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div
                    className={`w-14 h-14 bg-primary rounded-md flex items-center justify-center mx-auto mb-4 shadow-lg`}
                  >
                    <stat.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div className="text-4xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-semibold text-lg">
                    {stat.label}
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary/30 rounded-md blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
