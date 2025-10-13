
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ChevronRight, Book, Shield, Users, Eye, Target } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About AIMS Qualifications — Vision, Mission, Accreditation',
  description:
    'Learn about AIMS Qualifications’ mission, leadership, accreditations, partners, and campus locations.',
};

export default function AboutPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'about-banner');
  const campusImage = PlaceHolderImages.find((img) => img.id === 'campus');
  const visionImage = PlaceHolderImages.find((img) => img.id === 'vision');
  const missionImage = PlaceHolderImages.find((img) => img.id === 'mission');

  const subPages = [
      { href: '/about/leadership', title: 'Leadership & Faculty' },
      { href: '/about/accreditation', title: 'Accreditation & Partnerships' },
      { href: '/about/newsroom', title: 'Newsroom & Careers' },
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
        
        {/* Vision & Mission */}
        <section className="space-y-24">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                <div>
                  <h2 className="font-headline text-3xl font-bold text-primary flex items-center gap-4">
                    <Eye className="h-8 w-8 text-accent" />
                    Our Vision
                  </h2>
                  <p className="mt-4 text-2xl font-light text-muted-foreground">
                    To be the leading catalyst in making world-class international education a tangible and accessible reality for every aspiring learner across Africa.
                  </p>
                </div>
                {visionImage && (
                    <div className="overflow-hidden rounded-lg shadow-lg">
                        <Image
                        src={visionImage.imageUrl}
                        alt={visionImage.description}
                        data-ai-hint={visionImage.imageHint}
                        width={800}
                        height={600}
                        className="h-full w-full object-cover"
                        />
                    </div>
                )}
            </div>
             <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                <div className="order-2 md:order-1">
                  {missionImage && (
                      <div className="overflow-hidden rounded-lg shadow-lg">
                          <Image
                          src={missionImage.imageUrl}
                          alt={missionImage.description}
                          data-ai-hint={missionImage.imageHint}
                          width={800}
                          height={600}
                          className="h-full w-full object-cover"
                          />
                      </div>
                  )}
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="font-headline text-3xl font-bold text-primary flex items-center gap-4">
                    <Target className="h-8 w-8 text-accent" />
                    Our Mission
                  </h2>
                  <p className="mt-4 text-2xl font-light text-muted-foreground">
                    We are dedicated to empowering students by providing clear and affordable pathways to study, work, and thrive abroad. Through expert guidance, financial support, and global partnerships, we turn international educational aspirations into success stories.
                  </p>
                </div>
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
