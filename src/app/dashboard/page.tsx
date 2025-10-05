import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Award,
  CreditCard,
} from 'lucide-react';

const quickLinks = [
  {
    title: 'My Courses',
    description: 'View your progress and grades.',
    href: '/dashboard/courses',
    icon: BookOpen,
  },
  {
    title: 'Payment History',
    description: 'Check your tuition fee payments.',
    href: '/dashboard/payments',
    icon: CreditCard,
  },
  {
    title: 'My Certificates',
    description: 'Access your earned certificates.',
    href: '/dashboard/certificates',
    icon: Award,
  },
  {
    title: 'Internship Offers',
    description: 'Manage your career opportunities.',
    href: '/dashboard/internships',
    icon: Briefcase,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, John!</h1>
        <p className="text-muted-foreground">
          Here's a quick overview of your academic journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {quickLinks.map((link) => (
          <Link href={link.href} key={link.title}>
            <Card className="group h-full transition-all hover:border-primary hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {link.title}
                </CardTitle>
                <link.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  {link.description}
                </p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <span>Go to page</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
