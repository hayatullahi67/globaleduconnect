
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  Briefcase,
  HeartHandshake,
  Lightbulb,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Life & Campus Experience — AIMS Qualifications',
  description: 'Discover campus facilities, clubs, careers support, accommodation, and wellbeing services.',
};


const lifeSections = [
    {
        icon: GraduationCap,
        title: "Campus Experience",
        href: "/student-life/campus",
        description: "Immerse yourself in a vibrant and diverse community with students from over 50 countries.",
    },
    {
        icon: Briefcase,
        title: "Career Services",
        href: "/student-life/careers",
        description: "We connect you with our network of global partners for exclusive internships and job opportunities.",
    },
    {
        icon: Users,
        title: "Clubs & Organizations",
        href: "/student-life/clubs",
        description: "Join clubs, attend workshops, and participate in cultural events. There's always something happening.",
    },
    {
        icon: HeartHandshake,
        title: "Wellbeing & Support",
        href: "/student-life/support",
        description: "Access academic advising, counseling, and health services to ensure you thrive during your studies.",
    },
]

export default function StudentLifePage() {
  const lifeImage = PlaceHolderImages.find((img) => img.id === 'student-life');

  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Student Life
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary">
                More Than Just a Degree
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                At AIMS Qualifications, your education extends beyond the classroom. We provide a holistic experience designed to foster personal growth, professional development, and lifelong connections. Explore the resources and opportunities that make our community unique.
              </p>
               <div className="mt-8">
                  <Button asChild>
                    <Link href="/login">Student Portal Login</Link>
                  </Button>
                </div>
            </div>
            <div>
              {lifeImage && (
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={lifeImage.imageUrl}
                    alt={lifeImage.description}
                    data-ai-hint={lifeImage.imageHint}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
        </section>
        
        <section className="mt-24">
            <div className="text-center mb-12">
                <h2 className="font-headline text-3xl font-bold text-primary">Explore Student Life</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    From career support to campus clubs, discover the services and activities available to you.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {lifeSections.map((section) => (
                    <Link href={section.href} key={section.title}>
                        <Card className="group flex h-full flex-col transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader className="flex-row items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                                    <section.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <CardTitle className="font-headline text-xl">{section.title}</CardTitle>
                                    <p className="text-sm text-muted-foreground mt-1">{section.description}</p>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow flex items-end justify-end">
                                 <div className="flex items-center text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                                    Learn More <ChevronRight className="ml-1 h-4 w-4" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
}
