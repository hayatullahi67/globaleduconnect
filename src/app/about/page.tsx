import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { whyChooseUsPageData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

export default function AboutPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'about-banner');
  const campusImage = PlaceHolderImages.find((img) => img.id === 'campus');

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
              About Us
            </h1>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Mission & Values */}
        <section>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary">
                Our Mission & Values
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We are committed to democratizing education by providing
                world-class, affordable, and accessible learning opportunities.
                Our mission is to empower a new generation of global leaders,
                thinkers, and innovators from Africa and beyond.
              </p>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-semibold">Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Striving for the highest standards in teaching, research, and
                  student support.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-semibold">Accessibility</h3>
                <p className="text-sm text-muted-foreground">
                  Breaking down financial and geographical barriers to quality
                  education.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-semibold">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  Embracing technology and new teaching methodologies to enhance
                  learning.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Accreditation & Partnerships */}
        <section className="mt-24">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Accreditation & Partnerships
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Our commitment to quality is validated by leading international
              bodies and a network of prestigious partners.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsPageData.accreditations.map((acc, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-lg border bg-card p-6"
              >
                <acc.logo className="h-10 w-10 flex-shrink-0 text-accent" />
                <p className="font-semibold">{acc.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Attractions */}
        <section className="mt-24">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-primary">Why Study With Us?</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    Discover the unique advantages of joining the GlobalEduConnect community.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                {whyChooseUsPageData.attractions.map((item, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <item.icon className="h-8 w-8 text-primary"/>
                                <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{item.description}</p>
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
