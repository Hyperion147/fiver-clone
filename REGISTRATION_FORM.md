# Student Registration Form

A comprehensive, multi-step student registration form built with **React Hook Form**, **TanStack Query**, and **Zod** validation.

## Features

### 🎨 Beautiful UI/UX
- **Multi-step form** with animated progress indicator
- **Smooth transitions** between sections using Framer Motion
- **Gradient design** with emerald and cyan color scheme
- **Responsive layout** that works on all devices
- **Real-time validation** with helpful error messages

### 📋 Form Sections

#### 1. Personal Information
- First Name & Last Name
- Email Address
- Phone Number
- Date of Birth

#### 2. Academic Information
- University
- Degree
- Major/Field of Study
- Expected Graduation Year
- GPA (Optional)

#### 3. Skills & Experience
- **Dynamic Skills Management**: Add/remove skills with animated tags
- Bio (50-500 characters)
- Portfolio URL (Optional)
- LinkedIn URL (Optional)
- GitHub URL (Optional)
- Looking For (Internship/Part-time/Full-time/Freelance)
- Availability
- Terms & Conditions Agreement

### 🔧 Technical Stack

- **React Hook Form**: Performant form management with minimal re-renders
- **TanStack Query**: Powerful async state management for API calls
- **Zod**: TypeScript-first schema validation
- **Framer Motion**: Smooth animations and transitions
- **Next.js 16**: App Router with API routes
- **TypeScript**: Type-safe development

### 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── register/
│   │       └── route.ts          # API endpoint for registration
│   ├── register/
│   │   └── page.tsx              # Registration page
│   └── layout.tsx                # Root layout with QueryProvider
├── components/
│   ├── StudentRegistrationForm.tsx  # Main form component
│   └── QueryProvider.tsx         # TanStack Query provider
└── lib/
    ├── queryClient.ts            # Query client configuration
    └── validations/
        └── student.ts            # Zod validation schema
```

### 🚀 Usage

1. Navigate to `/register` to access the registration form
2. Fill out the three sections:
   - Personal Information
   - Academic Information
   - Skills & Experience
3. Each section validates before allowing progression
4. Submit the form to register

### 🔒 Validation Rules

- **Email**: Must be a valid email format
- **Phone**: Must be a valid international phone number
- **Skills**: At least one skill required
- **Bio**: Between 50-500 characters
- **GPA**: Must be between 0.0 and 4.0 (optional)
- **URLs**: Must be valid URLs (optional fields)
- **Terms**: Must agree to terms and conditions

### 🎯 API Endpoint

**POST** `/api/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@university.edu",
  "phone": "+1234567890",
  "dateOfBirth": "2000-01-01",
  "university": "MIT",
  "degree": "Bachelor of Science",
  "major": "Computer Science",
  "graduationYear": "2025",
  "gpa": "3.8",
  "skills": ["React", "TypeScript", "Node.js"],
  "bio": "Passionate computer science student...",
  "portfolioUrl": "https://johndoe.com",
  "linkedinUrl": "https://linkedin.com/in/johndoe",
  "githubUrl": "https://github.com/johndoe",
  "lookingFor": "internship",
  "availability": "immediate",
  "agreeToTerms": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful! Welcome to StudentHub.",
  "data": {
    "id": "abc123",
    "email": "john.doe@university.edu"
  }
}
```

### 🎨 Customization

The form uses a consistent color scheme:
- **Primary**: Emerald (green) - `from-emerald-500 to-cyan-500`
- **Background**: Gradient from emerald-50 to cyan-50
- **Accents**: Cyan for secondary elements

To customize colors, update the Tailwind classes in `StudentRegistrationForm.tsx`.

### 📝 Next Steps

To integrate with a real backend:

1. **Update API Route** (`app/api/register/route.ts`):
   - Connect to your database
   - Send confirmation emails
   - Create user accounts

2. **Add Success Redirect**:
   ```tsx
   onSuccess: (data) => {
     router.push('/dashboard');
   }
   ```

3. **Add Analytics**:
   - Track form completion rates
   - Monitor validation errors
   - Measure time to complete

### 🐛 Error Handling

The form includes comprehensive error handling:
- **Validation errors**: Displayed inline with helpful messages
- **API errors**: Shown in a toast notification
- **Network errors**: Gracefully handled with retry options

### ♿ Accessibility

- Semantic HTML structure
- Proper label associations
- Keyboard navigation support
- ARIA attributes where needed
- Focus management between sections

---

Built with ❤️ using modern web technologies
