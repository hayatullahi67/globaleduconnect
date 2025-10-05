import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  DollarSign,
  Globe,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Lightbulb,
  MapPin,
  Users,
} from 'lucide-react';

export type NavLink = {
  name: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'Programs', href: '/programs' },
  { name: 'Admissions', href: '/admissions' },
  { name: 'About', href: '/about' },
  { name: 'Student Life', href: '/student-life' },
  { name: 'Events', href: '/events' },
  { name: 'Contact', href: '/contact' },
];

export const dashboardNavLinks: NavLink[] = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'My Courses', href: '/dashboard/courses' },
  { name: 'Payments', href: '/dashboard/payments' },
  { name: 'Certificates', href: '/dashboard/certificates' },
  { name: 'Internships', href: '/dashboard/internships' },
];

export type Program = {
  id: string;
  slug: string;
  title: string;
  level: 'Diploma' | "Bachelor's" | "Master's" | 'DBA' | 'PhD' | 'Online';
  mode: 'Online' | 'On-campus';
  duration: string;
  tuitionFee: number;
  imageId: string;
  overview: string;
  curriculum: { module: string; description: string }[];
  admissionRequirements: string[];
  careerOpportunities: string[];
  startDate: string;
};

export const programs: Program[] = [
  {
    id: '1',
    slug: 'strategic-management-diploma',
    title: 'Diploma in Strategic Management',
    level: 'Diploma',
    mode: 'Online',
    duration: '1 Year',
    tuitionFee: 2500,
    imageId: 'program-diploma',
    overview: 'This program provides foundational knowledge in strategic management, preparing students for entry-level leadership roles.',
    curriculum: [
      { module: 'Introduction to Management', description: 'Core principles of business management.' },
      { module: 'Strategic Planning', description: 'Learn to develop and implement business strategies.' },
    ],
    admissionRequirements: ['High School Diploma or equivalent'],
    careerOpportunities: ['Junior Manager', 'Team Lead', 'Business Analyst'],
    startDate: 'September 1, 2024',
  },
  {
    id: '2',
    slug: 'bachelor-of-business-administration',
    title: 'Bachelor of Business Administration',
    level: "Bachelor's",
    mode: 'On-campus',
    duration: '3 Years',
    tuitionFee: 8000,
    imageId: 'program-bachelors',
    overview: 'A comprehensive degree covering all aspects of business administration, from finance to marketing.',
    curriculum: [
        { module: 'Financial Accounting', description: 'Understanding and preparing financial statements.' },
        { module: 'Marketing Principles', description: 'Fundamentals of marketing in the digital age.' },
        { module: 'Operations Management', description: 'Managing production and service delivery.' },
    ],
    admissionRequirements: ['High School Diploma', 'English Proficiency Test'],
    careerOpportunities: ['Marketing Manager', 'Financial Analyst', 'HR Specialist'],
    startDate: 'September 1, 2024',
  },
  {
    id: '3',
    slug: 'master-of-science-in-ai',
    title: 'Master of Science in AI',
    level: "Master's",
    mode: 'On-campus',
    duration: '2 Years',
    tuitionFee: 12000,
    imageId: 'program-masters',
    overview: 'An advanced degree focusing on artificial intelligence and machine learning, equipping students with skills for the tech industry.',
    curriculum: [
        { module: 'Machine Learning', description: 'Algorithms and statistical models.' },
        { module: 'Natural Language Processing', description: 'Teaching computers to understand human language.' },
        { module: 'AI Ethics', description: 'Ethical considerations in AI development.' },
    ],
    admissionRequirements: ["Bachelor's Degree in a related field", 'Programming experience'],
    careerOpportunities: ['AI Specialist', 'Data Scientist', 'Machine Learning Engineer'],
    startDate: 'October 1, 2024',
  },
  {
    id: '4',
    slug: 'doctor-of-business-administration',
    title: 'Doctor of Business Administration (DBA)',
    level: 'DBA',
    mode: 'Online',
    duration: '3 Years',
    tuitionFee: 20000,
    imageId: 'program-dba',
    overview: 'A professional doctorate for experienced executives who want to apply research to solve business problems.',
    curriculum: [
        { module: 'Advanced Research Methods', description: 'Quantitative and qualitative research techniques.' },
        { module: 'Global Leadership', description: 'Leading organizations in a global context.' },
        { module: 'Dissertation', description: 'Original research project on a business topic.' },
    ],
    admissionRequirements: ["Master's Degree", 'Minimum 5 years of management experience'],
    careerOpportunities: ['C-level Executive', 'Consultant', 'Business School Professor'],
    startDate: 'Anytime',
  },
  {
    id: '5',
    slug: 'phd-in-sustainable-development',
    title: 'PhD in Sustainable Development',
    level: 'PhD',
    mode: 'On-campus',
    duration: '4 Years',
    tuitionFee: 15000,
    imageId: 'program-phd',
    overview: 'A research-intensive doctorate focused on addressing global challenges related to sustainability.',
    curriculum: [
        { module: 'Economics of Sustainability', description: 'Economic models for sustainable growth.' },
        { module: 'Climate Change Policy', description: 'Policy solutions for climate change.' },
        { module: 'Thesis Research', description: 'Independent research leading to a doctoral thesis.' },
    ],
    admissionRequirements: ["Master's Degree in a relevant field", 'Strong research proposal'],
    careerOpportunities: ['Researcher', 'Policy Advisor', 'Academic'],
    startDate: 'September 1, 2024',
  },
  {
    id: '6',
    slug: 'online-mba',
    title: 'Online MBA',
    level: 'Online',
    mode: 'Online',
    duration: '18 Months',
    tuitionFee: 10000,
    imageId: 'program-online',
    overview: 'A flexible and affordable MBA program designed for working professionals to advance their careers.',
    curriculum: [
        { module: 'Corporate Finance', description: 'Financial decision-making in corporations.' },
        { module: 'Digital Marketing', description: 'Marketing strategies for the online world.' },
        { module: 'Capstone Project', description: 'A final project integrating all learned concepts.' },
    ],
    admissionRequirements: ["Bachelor's Degree", '2 years of work experience'],
    careerOpportunities: ['Senior Manager', 'Entrepreneur', 'Business Development Manager'],
    startDate: 'Anytime',
  },
];

export type Testimonial = {
  name: string;
  program: string;
  quote: string;
  imageId: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Amina Okoro',
    program: 'Online MBA',
    quote: 'The flexibility of the online program allowed me to study while working full-time. The faculty is world-class, and I connected with peers from all over the globe.',
    imageId: 'testimonial-1',
  },
  {
    name: 'Johnathan Smith',
    program: 'Bachelor of Business Administration',
    quote: 'GlobalEduConnect provided me with an incredible foundation. The internship opportunities were a game-changer for my career.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Isabella Rossi',
    program: 'MSc in AI',
    quote: 'The curriculum is cutting-edge and the professors are leaders in the field. I felt challenged and supported throughout my journey.',
    imageId: 'testimonial-3',
  },
];

export type WhyChooseUsFeature = {
  icon: React.ElementType;
  title: string;
  description: string;
};

export const whyChooseUsFeatures: WhyChooseUsFeature[] = [
  {
    icon: Globe,
    title: 'Global Recognition',
    description: 'Our degrees are internationally accredited, opening doors to a world of opportunities.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Tuition',
    description: 'We believe in accessible education, offering premium programs without the premium price tag.',
  },
  {
    icon: Briefcase,
    title: 'Career-Focused Learning',
    description: 'Gain practical skills and internship experience to accelerate your career growth.',
  },
  {
    icon: Users,
    title: 'Expert Faculty',
    description: 'Learn from industry leaders and renowned academics from around the world.',
  },
  {
    icon: Laptop,
    title: 'Flexible Learning',
    description: 'Choose between online and on-campus programs to fit your lifestyle and learning preferences.',
  },
  {
    icon: HeartHandshake,
    title: 'Diverse Community',
    description: 'Join a vibrant and supportive network of students and alumni from over 50 countries.',
  },
];

export type InternshipStory = {
  id: number;
  title: string;
  company: string;
  imageId: string;
};

export const internshipStories: InternshipStory[] = [
  { id: 1, title: 'From Classroom to Boardroom', company: 'Global Tech Inc.', imageId: 'internship-1' },
  { id: 2, title: 'Startup Innovation Challenge', company: 'Innovate Africa', imageId: 'internship-2' },
  { id: 3, title: 'Marketing a Fortune 500', company: 'Pinnacle Corp.', imageId: 'internship-3' },
  { id: 4, title: 'AI for Social Good', company: 'Data Insights', imageId: 'internship-1' },
  { id: 5, title: 'Sustainable Finance Project', company: 'GreenBank', imageId: 'internship-2' },
];

export type Event = {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  imageId: string;
};

export const events: Event[] = [
  {
    id: '1',
    title: 'Global Leadership Summit',
    date: 'October 25, 2024',
    location: 'On-campus & Virtual',
    description: 'Join world leaders and CEOs to discuss the future of global business.',
    imageId: 'event-1',
  },
  {
    id: '2',
    title: 'AI in Healthcare Webinar',
    date: 'November 12, 2024',
    location: 'Online',
    description: 'Discover how AI is revolutionizing the healthcare industry.',
    imageId: 'event-3',
  },
  {
    id: '3',
    title: 'Alumni Networking Night',
    date: 'December 5, 2024',
    location: 'Campus Grand Hall',
    description: 'Connect with our extensive alumni network from various industries.',
    imageId: 'event-2',
  },
];

export const socialLinks = {
  facebook: '#',
  twitter: '#',
  linkedin: '#',
  instagram: '#',
};

export const studentDashboardData = {
    courses: [
        { id: 1, title: 'Corporate Finance', progress: 75, grade: 'A-' },
        { id: 2, title: 'Digital Marketing', progress: 45, grade: 'B+' },
        { id: 3, title: 'Capstone Project', progress: 20, grade: 'In Progress' },
    ],
    payments: [
        { id: 'pay1', date: '2024-08-01', amount: 5000, status: 'Paid' },
        { id: 'pay2', date: '2024-02-01', amount: 5000, status: 'Paid' },
    ],
    certificates: [
        { id: 1, title: 'Certificate in Business Analytics', date: '2023-05-20' },
    ],
    internships: [
        { id: 1, company: 'Innovate Africa', role: 'Business Development Intern', status: 'Completed' },
        { id: 2, company: 'Global Tech Inc.', role: 'AI Research Intern', status: 'Offer Received' },
    ]
};

export const whyChooseUsPageData = {
    accreditations: [
        { name: 'International Accreditation Council for Business Education (IACBE)', logo: Award },
        { name: 'European Council for Business Education (ECBE)', logo: Award },
        { name: 'National Accreditation Board (NAB)', logo: Award },
    ],
    attractions: [
        { title: 'Prime Location', description: 'Our campus is located in a vibrant city hub, offering a rich cultural experience and networking opportunities.', icon: MapPin },
        { title: 'Innovative Curriculum', description: 'Our programs are constantly updated to reflect the latest industry trends and technological advancements.', icon: Lightbulb },
        { title: 'Global Internships', description: 'We partner with multinational corporations to provide exclusive internship placements for our students.', icon: Briefcase },
    ]
};
