"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "For Students", href: "/students" },
  { name: "For Recruiters", href: "#for-recruiters" },
];

export default function ResizableNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Transform values based on scroll
  const navWidth = useTransform(scrollY, [0, 100], ["80%", "70%"]);
  const navPadding = useTransform(scrollY, [0, 100], ["0.8rem", "1rem"]);
  const navBorderRadius = useTransform(scrollY, [0, 100], ["0rem", "0.5rem"]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4"
      >
        <motion.div
          style={{
            width: navWidth,
            padding: navPadding,
            borderRadius: navBorderRadius,
          }}
          className="bg-card/80 backdrop-blur-xl shadow-lg border border-border/50 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              whileHover={{ scale: 0.98 }}
              href="#"
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground font-bold text-xl">
                  S
                </span>
              </div>
              <span className="text-2xl font-bold text-primary">
                StudentHub
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 text-foreground hover:text-primary font-medium transition-colors rounded-md hover:bg-secondary/50 relative group"
                >
                  {item.name}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2.5 text-primary font-semibold hover:text-primary transition-colors rounded-md hover:bg-secondary/50"
              >
                Sign In
              </motion.button>
              <motion.button
                whileHover={{
                  scale: 0.98,
                }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-md transition-all relative overflow-hidden group"
              >
                <span className="relative z-10">Get Started</span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </motion.button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, x: "100%" }}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          x: mobileMenuOpen ? 0 : "100%",
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-40 lg:hidden bg-background"
      >
        <div className="flex flex-col h-full pt-24 px-6">
          {/* Mobile Navigation Links */}
          <div className="flex flex-col gap-2">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: 50 }}
                animate={{
                  opacity: mobileMenuOpen ? 1 : 0,
                  x: mobileMenuOpen ? 0 : 50,
                }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setMobileMenuOpen(false)}
                className="px-6 py-4 text-lg font-semibold text-foreground hover:text-primary hover:bg-secondary rounded-md transition-all"
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          {/* Mobile CTA Buttons */}
          <div className="flex flex-col gap-4 mt-8">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: mobileMenuOpen ? 1 : 0,
                y: mobileMenuOpen ? 0 : 20,
              }}
              transition={{ delay: 0.4 }}
              className="w-full px-6 py-4 text-primary font-semibold border-2 border-primary rounded-md hover:bg-secondary transition-all"
            >
              Sign In
            </motion.button>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: mobileMenuOpen ? 1 : 0,
                y: mobileMenuOpen ? 0 : 20,
              }}
              transition={{ delay: 0.5 }}
              className="w-full px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-md shadow-lg"
            >
              Get Started
            </motion.button>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </>
  );
}
