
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
  Star,
  FileText,
  ShieldCheck,
} from 'lucide-react';

export type NavLink = {
  name: string;
  href: string;
  subLinks?: NavLink[];
};

export const navLinks: NavLink[] = [
  { name: 'Home', href: '/' },
  { 
    name: 'Programmes', 
    href: '/programs',
    subLinks: [
      { name: 'All Courses', href: '/programs/courses' },
      { name: 'Undergraduate', href: '/programs/undergraduate' },
      { name: 'Postgraduate', href: '/programs/postgraduate' },
      { name: 'Diploma', href: '/programs/diploma' },
      { name: 'Doctorate', href: '/programs/doctorate' },
      { name: 'Online', href: '/programs/online' },
    ]
  },
  { 
    name: 'Admissions', 
    href: '/admissions',
    subLinks: [
      { name: 'How to Apply', href: '/admissions/how-to-apply' },
      { name: 'Entry Requirements', href: '/admissions/entry-requirements' },
      { name: 'Fees & Scholarships', href: '/admissions/fees-and-scholarships' },
      { name: 'International Students', href: '/admissions/international' },
      { name: 'Apply Now', href: '/admissions/apply' },
    ]
  },
  {
    name: 'About',
    href: '/about',
    subLinks: [
      { name: 'Leadership & Faculty', href: '/about/leadership' },
      { name: 'Accreditation & Partnerships', href: '/about/accreditation' },
      { name: 'Newsroom & Careers', href: '/about/newsroom' },
    ],
  },
  { 
    name: 'Student Life', 
    href: '/student-life',
    subLinks: [
        { name: 'Campus Experience', href: '/student-life/campus' },
        { name: 'Career Services', href: '/student-life/careers' },
        { name: 'Clubs & Organizations', href: '/student-life/clubs' },
        { name: 'Wellbeing & Support', href: '/student-life/support' },
    ],
  },
  { 
    name: 'Events', 
    href: '/events',
    subLinks: [
        { name: 'Events Calendar', href: '/events/calendar' },
        { name: 'Publications', href: '/events/publications' },
        { name: 'Open Days', href: '/events/open-days' },
    ],
  },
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
  level: 'Diploma' | "Undergraduate" | "Postgraduate" | 'Doctorate' | 'Online';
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
    slug: 'diploma-in-business-studies',
    title: 'Diploma in Business Studies',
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
    slug: 'bachelor-of-computer-science',
    title: 'Bachelor of Computer Science',
    level: "Undergraduate",
    mode: 'On-campus',
    duration: '3 Years',
    tuitionFee: 8000,
    imageId: 'program-bachelors',
    overview: 'A comprehensive degree covering all aspects of computer science, from software engineering to AI.',
    curriculum: [
        { module: 'Data Structures & Algorithms', description: 'Core concepts for efficient programming.' },
        { module: 'Software Engineering', description: 'Principles of building robust software.' },
        { module: 'Operating Systems', description: 'Understanding how computers manage resources.' },
    ],
    admissionRequirements: ['High School Diploma', 'Mathematics Proficiency'],
    careerOpportunities: ['Software Engineer', 'Data Analyst', 'Systems Architect'],
    startDate: 'September 1, 2024',
  },
  {
    id: '3',
    slug: 'master-of-science-in-data-science',
    title: 'MSc in Data Science',
    level: "Postgraduate",
    mode: 'On-campus',
    duration: '2 Years',
    tuitionFee: 12000,
    imageId: 'program-masters',
    overview: 'An advanced degree focusing on data science and machine learning, equipping students with skills for the tech industry.',
    curriculum: [
        { module: 'Machine Learning', description: 'Algorithms and statistical models.' },
        { module: 'Big Data Technologies', description: 'Working with large-scale data systems.' },
        { module: 'AI Ethics', description: 'Ethical considerations in AI development.' },
    ],
    admissionRequirements: ["Bachelor's Degree in a related field", 'Programming experience'],
    careerOpportunities: ['Data Scientist', 'Machine Learning Engineer', 'BI Analyst'],
    startDate: 'October 1, 2024',
  },
  {
    id: '4',
    slug: 'doctor-of-business-administration',
    title: 'Doctor of Business Administration (DBA)',
    level: 'Doctorate',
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
    slug: 'bachelor-of-business-administration',
    title: 'Bachelor of Business Administration',
    level: "Undergraduate",
    mode: 'On-campus',
    duration: '3 Years',
    tuitionFee: 7500,
    imageId: 'program-bachelors',
    overview: 'A comprehensive degree covering all aspects of business administration.',
    curriculum: [
        { module: 'Marketing Principles', description: 'Core concepts for marketing.' },
        { module: 'Financial Accounting', description: 'Principles of financial accounting.' },
    ],
    admissionRequirements: ['High School Diploma'],
    careerOpportunities: ['Business Analyst', 'Marketing Manager'],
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
    program: 'Online MBA from Nigeria',
    quote: 'The flexibility of the online program allowed me to study while working full-time. The faculty is world-class, and I connected with peers from all over the globe.',
    imageId: 'testimonial-1',
  },
  {
    name: 'David Chen',
    program: 'BSc Computer Science from Kenya',
    quote: 'AIMS Qualifications provided me with an incredible foundation. The internship opportunities were a game-changer for my career.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Fatima Hassan',
    program: 'MSc in Data Science from Ghana',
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
    title: 'UK Qualifications',
    description: 'Earn a globally recognized UK qualification that is respected by employers worldwide.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Fees',
    description: 'We offer competitive tuition fees and scholarships to make education accessible.',
  },
  {
    icon: Briefcase,
    title: 'Career Advancement',
    description: 'Our programs are designed with your career in mind, leading to tangible outcomes.',
  },
   {
    icon: ShieldCheck,
    title: 'Visa & Study Support',
    description: 'Expert guidance through the visa application process and relocation support.',
  },
  {
    icon: Laptop,
    title: 'Flexible Learning',
    description: 'Choose between online and on-campus programs to fit your lifestyle.',
  },
  {
    icon: Users,
    title: 'Global Community',
    description: 'Join a vibrant network of students, alumni, and faculty from across Africa and the world.',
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


export const newsItems = [
    { 
        slug: 'aims-launches-new-ai-doctorate-program',
        title: 'AIMS Qualifications Launches New AI Doctorate Program', 
        date: '2024-10-15', 
        category: 'Academics',
        imageId: 'event-1',
        content: 'AIMS Qualifications has announced the launch of its groundbreaking Doctorate in Artificial Intelligence program, designed to cultivate the next generation of AI researchers and leaders. The program will focus on ethics, advanced machine learning, and real-world applications.'
    },
    { 
        slug: 'partnership-with-global-tech-inc',
        title: 'Partnership with Global Tech Inc. to Offer New Internships', 
        date: '2024-09-30', 
        category: 'Partnerships',
        imageId: 'internship-1',
        content: 'In a landmark move, AIMS Qualifications has partnered with Global Tech Inc. to provide exclusive internship opportunities for its top students. This collaboration will bridge the gap between academia and industry, offering students invaluable hands-on experience.'
    },
    { slug: 'dr-evelyn-reed-on-the-future-of-education',
        title: 'Our President, Dr. Evelyn Reed, on the Future of Education', 
        date: '2024-09-20', 
        category: 'Leadership',
        imageId: 'testimonial-1',
        content: 'Dr. Evelyn Reed, President of AIMS Qualifications, shared her vision for the future of higher education in a keynote address at the Global Education Summit. She emphasized the need for flexible, accessible, and technology-driven learning models.'
    },
];

export const visaSupportSteps = [
    {
        icon: FileText,
        title: "Initial Consultation & Document Checklist",
        description: "We start with a one-on-one session to assess your eligibility and provide a detailed checklist of all required documents."
    },
    {
        icon: ShieldCheck,
        title: "Application Review & Submission",
        description: "Our experts meticulously review your application and supporting documents to ensure they meet the visa requirements before submission."
    },
    {
        icon: Briefcase,
        title: "Interview Preparation",
        description: "We conduct mock interviews to prepare you for the real visa interview, providing feedback to build your confidence."
    },
    {
        icon: Globe,
        title: "Post-Arrival Support",
        description: "Our support doesn't end once you get your visa. We help you with accommodation, airport pickup, and settling into your new life."
    },
];

export const scholarships = [
    { name: 'African Future Leaders Grant', amount: 'Up to 70% of tuition', eligibility: 'For exceptional students from Africa with strong leadership potential and a commitment to community development.' },
    { name: 'Women in STEM Scholarship', amount: '$10,000', eligibility: 'Awarded to outstanding female students enrolling in Science, Technology, Engineering, and Mathematics (STEM) programmes.' },
    { name: 'AIMS Global Achiever Award', amount: 'Full Tuition Waiver', eligibility: 'A highly competitive award for a student with a perfect academic record and a compelling personal vision.' },
];
