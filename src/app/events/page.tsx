

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { events } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, MapPin, Ticket, BookOpen, Presentation, GraduationCap } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Research & Events — AIMS Qualifications',
  description: 'Read research outputs, register for conferences, open days and webinars.',
};

const subPages = [
    {
        title: "Events Calendar",
        href: "/events/calendar",
        icon: Calendar,
        description: "Explore our upcoming webinars, workshops, and campus events."
    },
    {
        title: "Publications",
        href: "/events/publications",
        icon: BookOpen,
        description: "Read the latest research papers and articles from our faculty and students."
    },
    {
        title: "Open Days",
        href: "/events/open-days",
        icon: GraduationCap,
        description: "Join our virtual or on-campus open days to learn more about our programs."
    }
];

export default function EventsPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Research & Events
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Engage, Learn, and Discover</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                From groundbreaking research to engaging community events, explore the intellectual life at AIMS Qualifications. Connect with our community, learn from experts, and discover what makes us unique.
            </p>
        </section>
        
        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {subPages.map((page) => (
                <Link href={page.href} key={page.title}>
                    <Card className="group flex h-full flex-col text-center transition-all hover:border-primary hover:shadow-lg">
                        <CardHeader className="items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                                <page.icon className="h-6 w-6" />
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardTitle className="font-headline text-xl">{page.title}</CardTitle>
                            <p className="mt-2 text-sm text-muted-foreground">{page.description}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </section>
      </div>
    </div>
  );
}
