
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plane, Shield, Users, Building } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
    title: 'International Students | AIMS Qualifications',
    description: 'Visa support, accommodation, and resources for our global community.',
};

const supportServices = [
    {
        icon: Plane,
        title: "Visa Assistance",
        description: "Our dedicated international office provides step-by-step guidance to ensure a smooth visa application process.",
    },
    {
        icon: Building,
        title: "Accommodation Support",
        description: "We help you find safe and comfortable housing options, both on and off-campus, to suit your budget and preferences.",
    },
    {
        icon: Users,
        title: "Community & Integration",
        description: "Join a diverse community of students from over 50 countries. We host regular cultural events and activities.",
    },
    {
        icon: Shield,
        title: "Wellbeing & Support",
        description: "Access confidential counseling, academic support, and health services to ensure you thrive during your studies.",
    },
]

export default function InternationalStudentsPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'student-life');

  return (
    <div className="bg-background">
      {bannerImage && (
        <div className="relative h-72 w-full bg-primary">
          <Image
            src={bannerImage.imageUrl}
            alt={bannerImage.description}
            data-ai-hint={bannerImage.imageHint}
            fill
            className="object-cover opacity-30"
          />
          <div className="container relative z-10 flex h-full max-w-7xl flex-col justify-center text-center items-center">
            <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
              International Students
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
                Welcome to your home away from home. We are dedicated to supporting our international students every step of the way.
            </p>
          </div>
        </div>
      )}
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Comprehensive Support for a Global Community</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                Moving to a new country for your studies is a big step. Our comprehensive support services are designed to make your transition as smooth as possible, from the moment you apply to the day you graduate.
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
