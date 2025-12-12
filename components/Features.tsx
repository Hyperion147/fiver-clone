'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    GraduationCap,
    UserCheck,
    Shield,
    Zap,
    Award,
    MessageSquare,
    Sparkles,
} from 'lucide-react';

const features = [
    {
        icon: GraduationCap,
        title: 'Student Profiles',
        description:
            'Students can create comprehensive profiles showcasing their skills, projects, and achievements without revealing contact details.',
        color: 'from-emerald-400 via-green-400 to-teal-400',
        glowColor: 'rgba(16, 185, 129, 0.3)',
    },
    {
        icon: UserCheck,
        title: 'Verified Recruiters',
        description:
            'All recruiters are verified to ensure a safe and professional environment for students to connect with opportunities.',
        color: 'from-green-400 via-emerald-400 to-teal-400',
        glowColor: 'rgba(5, 150, 105, 0.3)',
    },
    {
        icon: Shield,
        title: 'Privacy First',
        description:
            'Your contact information stays private until you choose to share it. We prioritize student safety and data protection.',
        color: 'from-teal-400 via-cyan-400 to-emerald-400',
        glowColor: 'rgba(20, 184, 166, 0.3)',
    },
    {
        icon: Zap,
        title: 'Quick Matching',
        description:
            'Our smart algorithm matches students with relevant opportunities based on skills, interests, and career goals.',
        color: 'from-emerald-500 via-green-500 to-teal-500',
        glowColor: 'rgba(16, 185, 129, 0.4)',
    },
    {
        icon: Award,
        title: 'Skill Showcase',
        description:
            'Highlight your expertise, certifications, and portfolio projects to stand out to potential recruiters.',
        color: 'from-green-500 via-emerald-500 to-teal-500',
        glowColor: 'rgba(5, 150, 105, 0.4)',
    },
    {
        icon: MessageSquare,
        title: 'Secure Messaging',
        description:
            'Communicate with recruiters through our secure platform without exposing personal contact information.',
        color: 'from-teal-500 via-cyan-500 to-emerald-500',
        glowColor: 'rgba(20, 184, 166, 0.4)',
    },
];

export default function Features() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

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
        <section
            ref={ref}
            id="how-it-works"
            className="relative py-24 overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/30 to-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.1),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(20,184,166,0.1),transparent_50%)]" />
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
                    ease: 'easeInOut',
                }}
                className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl"
            />
            <motion.div
                animate={{
                    y: [0, 20, 0],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"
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
                        className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/80 backdrop-blur-sm rounded-full mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-semibold text-emerald-700">
                            Premium Features
                        </span>
                    </motion.div>

                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Why Choose{' '}
                        <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                            StudentHub
                        </span>
                        ?
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        A platform designed with students and recruiters in mind, offering
                        powerful features to connect talent with opportunity.
                    </p>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.03,
                                y: -12,
                                transition: { duration: 0.3 }
                            }}
                            className="group relative"
                        >
                            {/* Glow Effect */}
                            <motion.div
                                className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                                style={{
                                    background: `linear-gradient(135deg, ${feature.glowColor}, transparent)`,
                                }}
                            />

                            {/* Card */}
                            <div className="relative h-full bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-gray-200/50 overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:border-emerald-200/50">
                                {/* Gradient Background on Hover */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-green-50/30 to-teal-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    initial={false}
                                />

                                {/* Animated Mesh Pattern */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98140_1px,transparent_1px),linear-gradient(to_bottom,#10b98140_1px,transparent_1px)] bg-[size:24px_24px]" />
                                </div>

                                <div className="relative z-10 group">
                                    {/* Icon Container */}
                                    <motion.div
                                        whileHover={{
                                            rotate: [0, -10, 10, -10, 0],
                                            scale: 1.1,
                                        }}
                                        transition={{ duration: 0.5 }}
                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg relative overflow-hidden`}
                                    >
                                        {/* Icon Glow */}
                                        <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-colors duration-300" />
                                        <feature.icon className="w-8 h-8 text-white relative z-10" />

                                        {/* Shine Effect */}
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                            initial={{ x: '-100%' }}
                                            whileHover={{ x: '100%' }}
                                            transition={{ duration: 0.6 }}
                                        />
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-700 transition-colors duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-base">
                                        {feature.description}
                                    </p>

                                    {/* Hover Arrow */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        whileHover={{ opacity: 1, x: 0 }}
                                        className="mt-6 flex items-center gap-2 text-emerald-600 font-semibold text-sm"
                                    >
                                        <span>Learn more</span>
                                        <motion.span
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                ease: 'easeInOut'
                                            }}
                                        >
                                            →
                                        </motion.span>
                                    </motion.div>
                                </div>

                                {/* Decorative Corner Element */}
                                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
