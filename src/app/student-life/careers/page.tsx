
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Link, Users, Building, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Career Services | AIMS Qualifications',
  description: 'Explore career support, internship opportunities, and alumni networking events.',
};

const services = [
  {
    icon: Briefcase,
    title: 'Personalized Career Coaching',
    description: 'One-on-one sessions to help you define your career path, refine your resume, and practice for interviews.'
  },
  {
    icon: Building,
    title: 'Exclusive Internship Portal',
    description: 'Access to a curated list of internship and job opportunities with our network of global partners.'
  },
  {
    icon: Users,
    title: 'Networking Events',
    description: 'Connect with industry leaders, recruiters, and alumni at our regular career fairs and networking mixers.'
  },
  {
    icon: Link,
    title: 'Alumni Mentorship Program',
    description: 'Get paired with an experienced alumnus in your field for guidance and support.'
  }
];

const partners = [
    "Global Tech Inc.",
    "Innovate Africa",
    "Pinnacle Corp.",
    "Quantum Solutions",
    "Starlight Ventures",
    "Nexus Industries"
];

export default function CareersPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'internship-2');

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
              Career Services
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
                Your career journey starts on day one. We're here to help you succeed.
            </p>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Your Partner in Professional Success
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              Our Career Services team is dedicated to providing you with the resources, guidance, and opportunities needed to achieve your professional goals. From your first day until after you graduate, we are committed to your success.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service) => (
              <Card key={service.title}>
                <CardHeader className="flex-row items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                    <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Our Corporate Partners
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We collaborate with leading organizations to provide exclusive career opportunities for our students.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {partners.map((partner) => (
              <div key={partner} className="flex items-center justify-center rounded-lg border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md">
                 <p className="font-semibold text-muted-foreground">{partner}</p>
              </div>
            ))}
          </div>
        </section>
        
        <section className="mt-24 rounded-lg bg-primary p-8 text-center text-primary-foreground">
             <h2 className="font-headline text-3xl font-bold">Ready to Elevate Your Career?</h2>
             <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                Contact our Career Services team to schedule an appointment or explore our online resources.
             </p>
             <div className="mt-8">
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                    <a href="/contact">Contact Career Services</a>
                </Button>
             </div>
        </section>
      </div>
    </div>
  );
}
