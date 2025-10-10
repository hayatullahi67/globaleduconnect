
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ChevronRight, Book, Shield, Users } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About AIMS Qualifications — Vision, Mission, Accreditation',
  description:
    'Learn about AIMS Qualifications’ mission, leadership, accreditations, partners, and campus locations.',
};

export default function AboutPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'about-banner');
  const campusImage = PlaceHolderImages.find((img) => img.id === 'campus');

  const subPages = [
      { href: '/about/leadership', title: 'Leadership & Faculty' },
      { href: '/about/accreditation', title: 'Accreditation & Partnerships' },
      { href: '/about/newsroom', title: 'Newsroom & Careers' },
  ];
  
  const values = [
    {
      icon: Book,
      title: "Excellence",
      description: "Striving for the highest standards in teaching, research, and student support.",
    },
    {
      icon: Shield,
      title: "Accessibility",
      description: "Breaking down financial and geographical barriers to quality education.",
    },
    {
      icon: Users,
      title: "Innovation",
      description: "Embracing technology and new teaching methodologies to enhance learning.",
    }
  ];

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
          <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
            <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
              About AIMS Qualifications
            </h1>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Subpage Navigation */}
        <section className="mb-16">
             <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {subPages.map((page) => (
                    <Link href={page.href} key={page.href}>
                        <Card className="group transition-all hover:border-primary hover:shadow-md">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold text-lg">{page.title}</p>
                                    <ChevronRight className="h-6 w-6 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>
        
        {/* Mission & Values */}
        <section>
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Our Mission & Values
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              We are committed to democratizing education by providing
              world-class, affordable, and accessible learning opportunities.
              Our mission is to empower a new generation of global leaders,
              thinkers, and innovators from Africa and beyond.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                 <CardHeader className="items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <value.icon className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-xl">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* About Our Campus */}
        <section className="mt-24">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h2 className="font-headline text-3xl font-bold text-primary">
                About Our Campus
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                While we are a global online platform, our state-of-the-art
                campus provides a vibrant hub for on-campus students, events,
                and community engagement.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-accent"/>Modern classrooms and labs</li>
                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-accent"/>Extensive digital library</li>
                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-accent"/>Student collaboration lounges</li>
                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-accent"/>On-campus support services</li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
                {campusImage && (
                    <div className="overflow-hidden rounded-lg shadow-lg">
                        <Image
                        src={campusImage.imageUrl}
                        alt={campusImage.description}
                        data-ai-hint={campusImage.imageHint}
                        width={800}
                        height={600}
                        className="h-full w-full object-cover"
                        />
                    </div>
                )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
