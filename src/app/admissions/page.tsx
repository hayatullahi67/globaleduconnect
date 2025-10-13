
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Admissions | How to Apply Fees Scholarships — AIMS Qualifications',
  description:
    'Step-by-step guide to apply, entry requirements, fees, scholarships, and international student support.',
};

const subPages = [
    { 
        href: '/admissions/how-to-apply', 
        title: 'How to Apply',
        description: 'A step-by-step guide to our simple application process.'
    },
    { 
        href: '/admissions/entry-requirements', 
        title: 'Entry Requirements',
        description: 'Find out the academic and language requirements for your chosen programme.'
    },
    { 
        href: '/admissions/fees-and-scholarships', 
        title: 'Fees & Scholarships',
        description: 'Information on tuition fees, payment plans, and available financial aid.'
    },
    { 
        href: '/admissions/international', 
        title: 'International Students',
        description: 'Visa support, accommodation, and resources for our global community.'
    },
]

export default function AdmissionsPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Admissions
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
             <h2 className="font-headline text-3xl font-bold text-primary">Your Journey Starts Here</h2>
             <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                We're excited to guide you through the admissions process. Find all the information you need to prepare and submit your application to join our global community of learners.
             </p>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {subPages.map(page => (
                 <Link href={page.href} key={page.href}>
                    <Card className="group flex h-full flex-col transition-all hover:border-primary hover:shadow-lg">
                        <CardHeader>
                            <CardTitle className="font-headline">{page.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{page.description}</p>
                        </CardContent>
                        <div className="p-6 pt-0">
                            <div className="flex items-center text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                                Learn More <ChevronRight className="ml-1 h-4 w-4" />
                            </div>
                        </div>
                    </Card>
                 </Link>
            ))}
        </section>
        
        <section className="mt-24 rounded-lg bg-secondary p-8 text-center">
             <h2 className="font-headline text-3xl font-bold text-primary">Ready to Apply?</h2>
             <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Our application portal is simple, secure, and easy to navigate. Start your application today to take the next step in your academic and professional journey.
             </p>
             <div className="mt-8">
                <Button asChild size="lg">
                    <Link href="/admissions/apply">Go to Application Portal</Link>
                </Button>
             </div>
        </section>
      </div>
    </div>
  );
}
