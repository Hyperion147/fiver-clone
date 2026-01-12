"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  UserPlus,
  FileText,
  Search,
  Handshake,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Create Profile",
    description:
      "Sign up and build a comprehensive profile showcasing your skills, education, and projects.",
    icon: UserPlus,
    color: "from-primary to-primary",
    type: "student",
  },
  {
    id: 2,
    title: "Verify & Search",
    description:
      "Recruiters get verified while students browse curated opportunities matching their skills.",
    icon: Search,
    color: "from-primary to-primary",
    type: "recruiter",
  },
  {
    id: 3,
    title: "Connect & Interview",
    description:
      "Direct messaging and interview scheduling without leaving the platform.",
    icon: Handshake,
    color: "from-primary to-primary",
    type: "both",
  },
  {
    id: 4,
    title: "Hire & Succeed",
    description:
      "Seamless hiring process with automated contracts and secure payments.",
    icon: FileText,
    color: "from-primary to-primary",
    type: "both",
  },
];

export default function HowItWorks() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      className="relative py-24 overflow-hidden bg-background"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute left-0 right-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Seamless <span className="text-primary">Workflow</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From signup to success, we've streamlined the entire process for
            both students and recruiters.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-border/50 transform -translate-x-1/2 hidden md:block">
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="absolute top-0 left-0 right-0 bg-primary origin-top w-full h-full"
            />
          </div>

          <div className="space-y-20 md:space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content Card */}
                <div className="flex-1 w-full">
                  <motion.div className="bg-card p-8 rounded-md shadow-xl border border-border/50 relative overflow-hidden group">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    />

                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-12 h-12 rounded-md bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                      >
                        <step.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <span className="text-5xl font-bold text-muted/20 absolute right-4 top-4">
                        0{step.id}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </div>
                  </motion.div>
                </div>

                {/* Center Point */}
                <div className="relative z-10 hidden md:flex items-center justify-center w-12 h-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className={`w-4 h-4 rounded-md bg-gradient-to-r ${step.color} shadow-[0_0_0_4px_rgba(255,255,255,0.1),0_0_0_8px_rgba(0,0,0,0.05)]`}
                  />
                </div>

                {/* Empty Space for Layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
