import { StudentRegistrationForm } from '@/components/StudentRegistrationForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Student Registration - StudentHub',
    description: 'Register as a student to showcase your skills and connect with recruiters',
};

export default function RegisterPage() {
    return <StudentRegistrationForm />;
}
