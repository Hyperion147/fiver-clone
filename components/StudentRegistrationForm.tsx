'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { studentRegistrationSchema, StudentRegistrationData } from '@/lib/validations/student';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, GraduationCap, Briefcase, CheckCircle, AlertCircle, Loader2, Plus, X, ArrowLeft, CalendarIcon } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

// API call to register student
const registerStudent = async (data: StudentRegistrationData) => {
    const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Registration failed');
    }

    return response.json();
};

export function StudentRegistrationForm() {
    const [currentSection, setCurrentSection] = useState(0);
    const [skillInput, setSkillInput] = useState('');

    const form = useForm<StudentRegistrationData>({
        resolver: zodResolver(studentRegistrationSchema),
        defaultValues: {
            skills: [],
            agreeToTerms: false,
        },
        mode: 'onChange'
    });

    const {
        watch,
        setValue,
        trigger,
        control,
        handleSubmit,
        formState: { errors }
    } = form;

    const mutation = useMutation({
        mutationFn: registerStudent,
        onSuccess: () => {
            // Handle success (e.g., redirect, show success message)
        },
        onError: (error) => {
            console.error('Registration failed:', error);
        },
    });

    const skills = watch('skills') || [];

    const addSkill = () => {
        if (skillInput.trim() && !skills.includes(skillInput.trim())) {
            setValue('skills', [...skills, skillInput.trim()]);
            setSkillInput('');
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setValue('skills', skills.filter(skill => skill !== skillToRemove));
    };

    const sections = [
        { title: 'Personal Info', icon: User },
        { title: 'Academic Info', icon: GraduationCap },
        { title: 'Skills & Experience', icon: Briefcase },
    ];

    const nextSection = async () => {
        let fieldsToValidate: (keyof StudentRegistrationData)[] = [];

        if (currentSection === 0) {
            fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth'];
        } else if (currentSection === 1) {
            fieldsToValidate = ['university', 'degree', 'major', 'graduationYear'];
        }

        const isValid = await trigger(fieldsToValidate);
        if (isValid && currentSection < sections.length - 1) {
            setCurrentSection(currentSection + 1);
        }
    };

    const prevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(currentSection - 1);
        }
    };

    const onSubmit = (data: StudentRegistrationData) => {
        mutation.mutate(data);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50 py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                {/* Back to Students Button */}
                <div className="mb-8">
                    <Link href="/students">
                        <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            whileHover={{ x: -5, scale: 1.01 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 px-6 py-2 bg-white/80 backdrop-blur-sm text-emerald-600 font-medium rounded-xl shadow-md hover:shadow-lg border border-emerald-300 transition-all group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            Back to Students Portal
                        </motion.button>
                    </Link>
                </div>

                {/* Header */}
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent mb-4"
                    >
                        Student Registration
                    </motion.h1>
                    <p className="text-gray-600 text-lg">Join our platform and showcase your talents</p>
                </div>

                {/* Progress Indicator */}
                <div className="mb-12">
                    <div className="flex justify-between items-center relative">
                        {/* Progress Line */}
                        <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10">
                            <motion.div
                                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                                initial={{ width: '0%' }}
                                animate={{ width: `${(currentSection / (sections.length - 1)) * 100}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>

                        {sections.map((section, index) => {
                            const Icon = section.icon;
                            const isActive = index === currentSection;
                            const isCompleted = index < currentSection;

                            return (
                                <motion.div
                                    key={index}
                                    className="flex flex-col items-center relative"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <motion.div
                                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${isActive
                                            ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                                            : isCompleted
                                                ? 'bg-emerald-500 text-white'
                                                : 'bg-white border-2 border-gray-300 text-gray-400'
                                            }`}
                                        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                                    >
                                        {isCompleted ? <CheckCircle size={24} /> : <Icon size={24} />}
                                    </motion.div>
                                    <span className={`text-sm font-medium ${isActive ? 'text-emerald-600' : 'text-gray-500'}`}>
                                        {section.title}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Form Card */}
                <motion.div
                    className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <Form {...form}>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <AnimatePresence mode="wait">
                                {/* Section 0: Personal Information */}
                                {currentSection === 0 && (
                                    <motion.div
                                        key="personal"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="space-y-6"
                                    >
                                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField
                                                control={control}
                                                name="firstName"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>First Name</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="John" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="lastName"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Last Name</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Doe" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={control}
                                            name="email"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Email Address</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="john.doe@university.edu" type="email" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField
                                                control={control}
                                                name="phone"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Phone Number</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="+1234567890" type="tel" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="dateOfBirth"
                                                render={({ field }) => (
                                                    <FormItem className="flex flex-col">
                                                        <FormLabel>Date of Birth</FormLabel>
                                                        <Popover>
                                                            <PopoverTrigger asChild>
                                                                <FormControl>
                                                                    <Button
                                                                        variant={"outline"}
                                                                        className={cn(
                                                                            "w-full pl-3 text-left font-normal",
                                                                            !field.value && "text-muted-foreground"
                                                                        )}
                                                                    >
                                                                        {field.value ? (
                                                                            format(new Date(field.value), "PPP")
                                                                        ) : (
                                                                            <span>Pick a date</span>
                                                                        )}
                                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                                    </Button>
                                                                </FormControl>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-auto p-0" align="start">
                                                                <Calendar
                                                                    mode="single"
                                                                    selected={field.value ? new Date(field.value) : undefined}
                                                                    onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                                                                    disabled={(date) =>
                                                                        date > new Date() || date < new Date("1900-01-01")
                                                                    }
                                                                    initialFocus
                                                                />
                                                            </PopoverContent>
                                                        </Popover>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {/* Section 1: Academic Information */}
                                {currentSection === 1 && (
                                    <motion.div
                                        key="academic"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Academic Information</h2>

                                        <FormField
                                            control={control}
                                            name="university"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>University</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Massachusetts Institute of Technology" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField
                                                control={control}
                                                name="degree"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Degree</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Bachelor of Science" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="major"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Major/Field of Study</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Computer Science" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField
                                                control={control}
                                                name="graduationYear"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Expected Graduation Year</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="2025" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="gpa"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>GPA (Optional)</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="3.8" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {/* Section 2: Skills & Experience */}
                                {currentSection === 2 && (
                                    <motion.div
                                        key="skills"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Skills & Experience</h2>

                                        <div className="space-y-4">
                                            <FormLabel>Skills</FormLabel>
                                            <div className="flex gap-2">
                                                <Input
                                                    value={skillInput}
                                                    onChange={(e) => setSkillInput(e.target.value)}
                                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                                    placeholder="e.g., React, Python, UI/UX Design"
                                                    className="flex-1"
                                                />
                                                <Button type="button" onClick={addSkill} className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white">
                                                    <Plus size={20} className="mr-2" /> Add
                                                </Button>
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                {skills.map((skill, index) => (
                                                    <motion.span
                                                        key={index}
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className="px-3 py-1 bg-gradient-to-r from-emerald-100 to-cyan-100 text-emerald-700 rounded-full flex items-center gap-2 text-sm font-medium"
                                                    >
                                                        {skill}
                                                        <button
                                                            type="button"
                                                            onClick={() => removeSkill(skill)}
                                                            className="hover:text-red-500 transition-colors"
                                                        >
                                                            <X size={14} />
                                                        </button>
                                                    </motion.span>
                                                ))}
                                            </div>
                                            {errors.skills && (
                                                <p className="text-sm font-medium text-destructive">{errors.skills.message}</p>
                                            )}
                                        </div>

                                        <FormField
                                            control={control}
                                            name="bio"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Bio</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Tell us about yourself..."
                                                            className="resize-none"
                                                            rows={4}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <FormField
                                                control={control}
                                                name="portfolioUrl"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Portfolio URL</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="https://yourportfolio.com" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="linkedinUrl"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>LinkedIn URL</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="https://linkedin.com/in/..." {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="githubUrl"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>GitHub URL</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="https://github.com/..." {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField
                                                control={control}
                                                name="lookingFor"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Looking For</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select an option" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value="internship">Internship</SelectItem>
                                                                <SelectItem value="part-time">Part-time</SelectItem>
                                                                <SelectItem value="full-time">Full-time</SelectItem>
                                                                <SelectItem value="freelance">Freelance</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={control}
                                                name="availability"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Availability</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select an option" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value="immediate">Immediate</SelectItem>
                                                                <SelectItem value="within-month">Within a month</SelectItem>
                                                                <SelectItem value="within-3-months">Within 3 months</SelectItem>
                                                                <SelectItem value="flexible">Flexible</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={control}
                                            name="agreeToTerms"
                                            render={({ field }) => (
                                                <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                                                    <FormControl>
                                                        <Checkbox
                                                            checked={field.value}
                                                            onCheckedChange={field.onChange}
                                                        />
                                                    </FormControl>
                                                    <div className="space-y-1 leading-none">
                                                        <FormLabel>
                                                            I agree to the terms and conditions and privacy policy
                                                        </FormLabel>
                                                    </div>
                                                </FormItem>
                                            )}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Navigation Buttons */}
                            <div className="flex justify-between pt-6 border-t border-gray-100">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={prevSection}
                                    disabled={currentSection === 0}
                                    className="px-8"
                                >
                                    Previous
                                </Button>

                                {currentSection < sections.length - 1 ? (
                                    <Button
                                        type="button"
                                        onClick={nextSection}
                                        className="px-8 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90 transition-opacity"
                                    >
                                        Next
                                    </Button>
                                ) : (
                                    <Button
                                        type="submit"
                                        disabled={mutation.isPending}
                                        className="px-8 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90 transition-opacity"
                                    >
                                        {mutation.isPending ? (
                                            <>
                                                <Loader2 className="animate-spin mr-2" size={20} />
                                                Submitting...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle size={20} className="mr-2" />
                                                Submit Registration
                                            </>
                                        )}
                                    </Button>
                                )}
                            </div>
                        </form>
                    </Form>

                    {/* Success/Error Messages */}
                    <AnimatePresence>
                        {mutation.isSuccess && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-emerald-700"
                            >
                                <CheckCircle size={24} />
                                <span className="font-medium">Registration successful! Welcome aboard!</span>
                            </motion.div>
                        )}

                        {mutation.isError && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700"
                            >
                                <AlertCircle size={24} />
                                <span className="font-medium">Registration failed. Please try again.</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </div>
    );
}
