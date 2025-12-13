'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'For Students', href: '/students' },
    { name: 'For Recruiters', href: '#for-recruiters' },
];

export default function ResizableNavbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    // Transform values based on scroll
    const navWidth = useTransform(scrollY, [0, 100], ['85%', '70%']);
    const navPadding = useTransform(scrollY, [0, 100], ['1.2rem', '1rem']);
    const navBorderRadius = useTransform(scrollY, [0, 100], ['1.5rem', '3rem']);
    const logoScale = useTransform(scrollY, [0, 100], [1, 0.85]);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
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
                    className="bg-white/80 backdrop-blur-xl shadow-lg border border-gray-200/50 transition-all duration-300"
                >
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <motion.a
                            style={{ scale: logoScale }}
                            whileHover={{ scale: 1.02, y: -1 }}
                            href="#"
                            className="flex items-center gap-2 cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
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
                                    className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium transition-colors rounded-lg hover:bg-emerald-50/50 relative group"
                                >
                                    {item.name}
                                    <motion.div
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 origin-left"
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
                                className="px-5 py-2.5 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors rounded-xl hover:bg-emerald-50/50"
                            >
                                Sign In
                            </motion.button>
                            <motion.button
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: '0 20px 40px rgba(16, 185, 129, 0.4)',
                                }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all relative overflow-hidden group"
                            >
                                <span className="relative z-10">Get Started</span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600"
                                    initial={{ x: '100%' }}
                                    whileHover={{ x: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.button>
                        </div>

                        {/* Mobile Menu Button */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6 text-gray-700" />
                            ) : (
                                <Menu className="w-6 h-6 text-gray-700" />
                            )}
                        </motion.button>
                    </div>
                </motion.div>
            </motion.nav>

            {/* Mobile Menu */}
            <motion.div
                initial={{ opacity: 0, x: '100%' }}
                animate={{
                    opacity: mobileMenuOpen ? 1 : 0,
                    x: mobileMenuOpen ? 0 : '100%',
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-40 lg:hidden bg-white"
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
                                className="px-6 py-4 text-lg font-semibold text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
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
                            className="w-full px-6 py-4 text-emerald-600 font-semibold border-2 border-emerald-500 rounded-xl hover:bg-emerald-50 transition-all"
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
                            className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/30"
                        >
                            Get Started
                        </motion.button>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-emerald-50 to-transparent pointer-events-none" />
                </div>
            </motion.div>
        </>
    );
}
