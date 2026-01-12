"use client";

import { motion } from "framer-motion";
import {
  UserPlus,
  LogIn,
  GraduationCap,
  Briefcase,
  Star,
  TrendingUp,
  ArrowLeft,
  Home,
} from "lucide-react";
import Link from "next/link";

export default function StudentsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="pt-10 pb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto text-center"
        >
          <Link href="/">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: -5, scale: 1.01 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-2 bg-card/80 backdrop-blur-sm text-primary font-medium  shadow-md border border-primary transition-all group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <Home className="w-5 h-5" />
              Back to Home
            </motion.button>
          </Link>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-md bg-primary mb-6 shadow-2xl"
          >
            <GraduationCap className="w-10 h-10 text-primary-foreground" />
          </motion.div>

          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-7xl font-bold text-foreground mb-6"
          >
            Welcome, Students!
          </motion.h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto"
          >
            Join thousands of students showcasing their skills and connecting
            with top recruiters
          </motion.p>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Register Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <Link href="/students/register">
                <div className="bg-card rounded-md p-8 shadow-xl border-2 border-border hover:border-primary transition-all cursor-pointer h-full">
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-md bg-primary flex items-center justify-center mb-6 shadow-lg transition-all"
                    >
                      <UserPlus className="w-8 h-8 text-primary-foreground" />
                    </motion.div>

                    <h2 className="text-3xl font-bold text-foreground mb-4">
                      New Student?
                    </h2>

                    <p className="text-muted-foreground mb-6 text-lg">
                      Create your profile and start showcasing your talents to
                      recruiters worldwide
                    </p>

                    <div className="space-y-3 mb-8 text-left w-full">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-md bg-secondary" />
                        <span>Build your professional profile</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-md bg-secondary" />
                        <span>Showcase your skills & projects</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-md bg-secondary" />
                        <span>Connect with top recruiters</span>
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full px-8 py-4 bg-primary text-primary-foreground font-bold rounded-md shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <UserPlus className="w-5 h-5" />
                      Register Now
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Login Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <Link href="/login">
                <div className="bg-card rounded-md p-8 shadow-xl border-2 border-border hover:border-primary transition-all cursor-pointer h-full">
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      whileHover={{ rotate: -360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-md bg-primary flex items-center justify-center mb-6 shadow-lg transition-all"
                    >
                      <LogIn className="w-8 h-8 text-primary-foreground" />
                    </motion.div>

                    <h2 className="text-3xl font-bold text-foreground mb-4">
                      Already Registered?
                    </h2>

                    <p className="text-muted-foreground mb-6 text-lg">
                      Sign in to access your profile, manage applications, and
                      connect with recruiters
                    </p>

                    <div className="space-y-3 mb-8 text-left w-full">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-md bg-secondary" />
                        <span>Access your dashboard</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-md bg-secondary" />
                        <span>Manage your applications</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 rounded-md bg-secondary" />
                        <span>View recruiter messages</span>
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full px-8 py-4 bg-primary text-primary-foreground font-bold rounded-md shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <LogIn className="w-5 h-5" />
                      Sign In
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="pt-8 pb-4 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Why Join StudentHub?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div className="bg-card rounded-md p-6 shadow-lg border border-border/50">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">
                Real Opportunities
              </h4>
              <p className="text-muted-foreground">
                Connect with verified recruiters from top companies looking for
                talented students like you
              </p>
            </motion.div>

            <motion.div className="bg-card rounded-md p-6 shadow-lg border border-border/50">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">
                Showcase Your Skills
              </h4>
              <p className="text-muted-foreground">
                Build a comprehensive profile highlighting your projects,
                skills, and achievements
              </p>
            </motion.div>

            <motion.div className="bg-card rounded-md p-6 shadow-lg border border-border/50">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">
                Grow Your Career
              </h4>
              <p className="text-muted-foreground">
                Access internships, part-time jobs, and full-time positions
                tailored to your skills
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 right-20 w-64 h-64 bg-secondary/20 rounded-md blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-md blur-3xl"
        />
      </div>
    </div>
  );
}
