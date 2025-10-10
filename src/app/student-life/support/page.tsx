
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartHandshake, Shield, BookOpen, User } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wellbeing & Support | AIMS Qualifications',
  description: 'Discover the comprehensive support services available to students, from academic advising to mental health resources.',
};

const supportServices = [
    {
        icon: User,
        title: "Academic Advising",
        description: "Our advisors help you choose the right courses, track your progress, and stay on the path to graduation.",
    },
    {
        icon: HeartHandshake,
        title: "Mental Health & Counseling",
        description: "Confidential counseling services are available to help you navigate personal and academic challenges.",
    },
    {
        icon: Shield,
        title: "Disability Support Services",
        description: "We are committed to providing equal access and reasonable accommodations for students with disabilities.",
    },
    {
        icon: BookOpen,
        title: "Tutoring & Writing Center",
        description: "Get extra help with challenging subjects or improve your academic writing skills with peer tutors.",
    },
];

export default function SupportPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'testimonial-3');

  return (
    <div className="bg-background">
      {bannerImage && (
        <div className="relative h-64 w-full bg-primary">
          <Image
            src={bannerImage.imageUrl}
            alt={bannerImage.description}
            data-ai-hint={bannerImage.imageHint}
            fill
            className="object-cover opacity-30"
          />
          <div className="container relative z-10 flex h-full max-w-7xl flex-col items-center justify-center text-center">
            <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
              Wellbeing & Support
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
              Your success is our priority. We're here to support you in every aspect of your student journey.
            </p>
          </div>
        </div>
      )}
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">A Supportive Community</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                We believe that a supportive environment is key to academic and personal success. AIMS Qualifications offers a wide range of services to ensure you have the resources you need to thrive during your studies and beyond.
            </p>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {supportServices.map(service => (
                 <Card key={service.title} className="group flex h-full flex-col transition-all hover:border-primary hover:shadow-lg">
                    <CardHeader className="flex-row items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                            <service.icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                </Card>
            ))}
        </section>
      </div>
    </div>
  );
}
