'use client';

import { motion } from 'framer-motion';
import { UserPlus, LogIn, GraduationCap, Briefcase, Star, TrendingUp, ArrowLeft, Home } from 'lucide-react';
import Link from 'next/link';

export default function StudentsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">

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
                            className="flex items-center gap-2 px-6 py-2 bg-white/80 backdrop-blur-sm text-emerald-600 font-medium rounded-xl shadow-md hover:shadow-lg border border-emerald-300 transition-all group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <Home className="w-5 h-5" />
                            Back to Home
                        </motion.button>
                    </Link>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 mb-6 shadow-2xl shadow-emerald-500/30"
                    >
                        <GraduationCap className="w-10 h-10 text-white" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent mb-6"
                    >
                        Welcome, Students!
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto"
                    >
                        Join thousands of students showcasing their skills and connecting with top recruiters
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
                                <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-emerald-100 hover:border-emerald-300 transition-all cursor-pointer h-full">
                                    <div className="flex flex-col items-center text-center">
                                        <motion.div
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.6 }}
                                            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30 group-hover:shadow-2xl group-hover:shadow-emerald-500/50 transition-all"
                                        >
                                            <UserPlus className="w-8 h-8 text-white" />
                                        </motion.div>

                                        <h2 className="text-3xl font-bold text-gray-800 mb-4">
                                            New Student?
                                        </h2>

                                        <p className="text-gray-600 mb-6 text-lg">
                                            Create your profile and start showcasing your talents to recruiters worldwide
                                        </p>

                                        <div className="space-y-3 mb-8 text-left w-full">
                                            <div className="flex items-center gap-3 text-gray-700">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                <span>Build your professional profile</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-700">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                <span>Showcase your skills & projects</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-700">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                <span>Connect with top recruiters</span>
                                            </div>
                                        </div>

                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-full px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 group-hover:shadow-2xl group-hover:shadow-emerald-500/50 transition-all flex items-center justify-center gap-2"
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
                                <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-cyan-100 hover:border-cyan-300 transition-all cursor-pointer h-full">
                                    <div className="flex flex-col items-center text-center">
                                        <motion.div
                                            whileHover={{ rotate: -360 }}
                                            transition={{ duration: 0.6 }}
                                            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30 group-hover:shadow-2xl group-hover:shadow-cyan-500/50 transition-all"
                                        >
                                            <LogIn className="w-8 h-8 text-white" />
                                        </motion.div>

                                        <h2 className="text-3xl font-bold text-gray-800 mb-4">
                                            Already Registered?
                                        </h2>

                                        <p className="text-gray-600 mb-6 text-lg">
                                            Sign in to access your profile, manage applications, and connect with recruiters
                                        </p>

                                        <div className="space-y-3 mb-8 text-left w-full">
                                            <div className="flex items-center gap-3 text-gray-700">
                                                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                                                <span>Access your dashboard</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-700">
                                                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                                                <span>Manage your applications</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-700">
                                                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                                                <span>View recruiter messages</span>
                                            </div>
                                        </div>

                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/30 group-hover:shadow-2xl group-hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2"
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
                    <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
                        Why Join StudentHub?
                    </h3>

                    <div className="grid md:grid-cols-3 gap-8">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center mb-4">
                                <Briefcase className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-800 mb-3">
                                Real Opportunities
                            </h4>
                            <p className="text-gray-600">
                                Connect with verified recruiters from top companies looking for talented students like you
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                                <Star className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-800 mb-3">
                                Showcase Your Skills
                            </h4>
                            <p className="text-gray-600">
                                Build a comprehensive profile highlighting your projects, skills, and achievements
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                                <TrendingUp className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-800 mb-3">
                                Grow Your Career
                            </h4>
                            <p className="text-gray-600">
                                Access internships, part-time jobs, and full-time positions tailored to your skills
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
                        ease: 'linear',
                    }}
                    className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-emerald-200/30 to-cyan-200/30 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl"
                />
            </div>
        </div>
    );
}
