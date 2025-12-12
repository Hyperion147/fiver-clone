'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Users, Briefcase, TrendingUp, Sparkles, Star } from 'lucide-react';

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
                ease: 'easeInOut' as const,
            },
        },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background with Gradient Mesh */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-emerald-50/40 to-teal-50/30">
                {/* Radial Gradients */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.15),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.15),transparent_50%)]" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:64px_64px]" />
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
                    ease: 'linear',
                }}
                className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full blur-3xl"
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
                    ease: 'linear',
                }}
                className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-green-400/30 to-emerald-400/30 rounded-full blur-3xl"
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
                    className="absolute w-2 h-2 bg-emerald-500/40 rounded-full"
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
                        <div className="inline-flex items-center gap-2 px-5 py-1 bg-gradient-to-r from-emerald-100/90 to-teal-100/90 backdrop-blur-xl rounded-full border border-emerald-200/50 shadow-lg shadow-emerald-500/10">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
                            </span>
                            <Sparkles className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm font-semibold bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
                                Connecting Students & Recruiters
                            </span>
                        </div>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 my-8 leading-[1.1]"
                    >
                        Your Gateway to{' '}
                        <span className="relative inline-block">
                            <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                                Student Talent
                            </span>
                            {/* Underline decoration */}
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ delay: 1, duration: 0.8 }}
                                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-full origin-left"
                            />
                        </span>
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-[1.4] font-light"
                    >
                        Empowering students to showcase their skills and recruiters to
                        discover exceptional talent. Join the platform that{' '}
                        <span className="font-semibold text-emerald-700">bridges the gap</span>{' '}
                        between education and opportunity.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10"
                    >
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 10px 20px rgba(16, 185, 129, 0.4)'
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 text-white font-bold text-lg rounded-2xl shadow-2xl shadow-emerald-500/30 overflow-hidden"
                        >
                            {/* Animated gradient overlay */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600"
                                initial={{ x: '100%' }}
                                whileHover={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                            />
                            <span className="relative z-10 flex items-center gap-3">
                                I'm a Student
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </span>
                        </motion.button>

                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white/80 backdrop-blur-xl text-emerald-700 font-bold text-lg rounded-2xl border-2 border-emerald-500 hover:border-emerald-600 transition-all shadow-lg shadow-emerald-500/10"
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
                            { icon: Users, label: 'Active Students', value: '10,000+', color: 'from-emerald-500 to-green-500' },
                            { icon: Briefcase, label: 'Recruiters', value: '500+', color: 'from-green-500 to-teal-500' },
                            { icon: TrendingUp, label: 'Success Rate', value: '95%', color: 'from-teal-500 to-emerald-500' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                variants={floatingVariants}
                                animate="animate"
                                transition={{ delay: index * 0.2 }}
                                whileHover={{
                                    scale: 1.05,
                                    y: -10,
                                    boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)',
                                }}
                                className="relative group bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-gray-200/50 shadow-xl hover:border-emerald-200/50 transition-all duration-300"
                            >
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="relative z-10">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                                        <stat.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-gray-600 font-semibold text-lg">{stat.label}</div>
                                </div>

                                {/* Decorative corner */}
                                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
