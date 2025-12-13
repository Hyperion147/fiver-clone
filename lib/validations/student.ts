import { z } from 'zod';

export const studentRegistrationSchema = z.object({
    // Personal Information
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.email(),
    phone: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Invalid phone number'),
    dateOfBirth: z.string().min(1, 'Date of birth is required'),

    // Academic Information
    university: z.string().min(2, 'University name is required'),
    degree: z.string().min(2, 'Degree is required'),
    major: z.string().min(2, 'Major/Field of study is required'),
    graduationYear: z.string().regex(/^\d{4}$/, 'Invalid year format'),
    gpa: z.string().regex(/^[0-4]\.\d{1,2}$|^[0-4]$/, 'GPA must be between 0.0 and 4.0').optional(),

    // Skills & Experience
    skills: z.array(z.string()).min(1, 'At least one skill is required'),
    bio: z.string().min(50, 'Bio must be at least 50 characters').max(500, 'Bio must not exceed 500 characters'),
    portfolioUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
    linkedinUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
    githubUrl: z.string().url('Invalid URL').optional().or(z.literal('')),

    // Preferences
    lookingFor: z.enum(['internship', 'part-time', 'full-time', 'freelance']),
    availability: z.enum(['immediate', 'within-month', 'within-3-months', 'flexible']),

    // Terms
    agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to the terms and conditions'),
});

export type StudentRegistrationData = z.infer<typeof studentRegistrationSchema>;
