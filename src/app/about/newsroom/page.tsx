
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Newspaper, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Newsroom & Careers | AIMS Qualifications',
    description: 'Read the latest news from AIMS Qualifications and explore career opportunities with us.',
};

const newsItems = [
    { title: 'AIMS Qualifications Launches New AI Doctorate Program', date: '2024-10-15', category: 'Academics' },
    { title: 'Partnership with Global Tech Inc. to Offer New Internships', date: '2024-09-30', category: 'Partnerships' },
    { title: 'Our President, Dr. Evelyn Reed, on the Future of Education', date: '2024-09-20', category: 'Leadership' },
];

const jobOpenings = [
    { title: 'Admissions Counselor', department: 'Admissions', location: 'On-campus' },
    { title: 'Senior Full-Stack Developer', department: 'IT', location: 'Remote' },
    { title: 'Marketing Manager', department: 'Marketing', location: 'On-campus' },
];

export default function NewsroomPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Newsroom & Careers
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <div className="flex items-center gap-4">
            <Newspaper className="h-8 w-8 text-primary" />
            <h2 className="font-headline text-3xl font-bold text-primary">
              Latest News
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {newsItems.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardDescription>{item.date} | {item.category}</CardDescription>
                  <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardFooter>
                    <Button variant="link" className="p-0">Read More <ChevronRight className="ml-1 h-4 w-4" /></Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
        
        <section className="mt-24">
          <div className="flex items-center gap-4">
            <Briefcase className="h-8 w-8 text-primary" />
            <h2 className="font-headline text-3xl font-bold text-primary">
              Work With Us
            </h2>
          </div>
          <p className="mt-4 text-lg text-muted-foreground">
            Join our mission to transform education. We're looking for passionate individuals to join our global team.
          </p>
          <div className="mt-8 space-y-4">
            {jobOpenings.map((job) => (
                <Card key={job.title} className="group transition-all hover:border-primary hover:shadow-md">
                    <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                            <div>
                                <p className="font-semibold">{job.title}</p>
                                <p className="text-sm text-muted-foreground">{job.department} &middot; {job.location}</p>
                            </div>
                            <Button variant="outline" className="mt-4 sm:mt-0" asChild>
                                <Link href="#">Apply Now <ChevronRight className="ml-2 h-4 w-4"/></Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
