'use client';

import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

const footerLinks = {
    Platform: ['How it Works', 'For Students', 'For Recruiters', 'Pricing'],
    Company: ['About Us', 'Careers', 'Blog', 'Press Kit'],
    Resources: ['Help Center', 'Community', 'Privacy Policy', 'Terms of Service'],
    Connect: ['Contact Us', 'Support', 'Feedback', 'Partners'],
};

const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
    return (
        <footer className="bg-gradient-to-b from-white to-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 mb-4"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-bold text-gray-900">
                                Student<span className="text-[#10b981]">Hub</span>
                            </span>
                        </motion.div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Connecting talented students with opportunities and recruiters with exceptional talent.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#10b981] flex items-center justify-center transition-colors group"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-bold text-gray-900 mb-4">{category}</h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <motion.a
                                            href="#"
                                            whileHover={{ x: 5 }}
                                            className="text-gray-600 hover:text-[#10b981] transition-colors inline-block"
                                        >
                                            {link}
                                        </motion.a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-12"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                Stay Updated
                            </h3>
                            <p className="text-gray-600">
                                Get the latest updates on new features and opportunities.
                            </p>
                        </div>
                        <div className="flex gap-3 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 md:w-64 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-gradient-to-r from-[#10b981] to-[#059669] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
                            >
                                Subscribe
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-600 text-sm flex items-center gap-1">
                            © 2025 StudentHub. Made with{' '}
                            <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for students
                            and recruiters.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <a href="#" className="text-gray-600 hover:text-[#10b981] transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-gray-600 hover:text-[#10b981] transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="text-gray-600 hover:text-[#10b981] transition-colors">
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
