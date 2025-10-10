
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BarChart2, Briefcase, Paintbrush, Globe, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Clubs & Organizations | AIMS Qualifications',
  description: 'Explore a variety of student-led clubs and organizations at AIMS Qualifications.',
};

const clubs = [
  { icon: Briefcase, name: 'Business & Entrepreneurship Club', description: 'For aspiring business leaders and startup founders. Hosts competitions and networking events.' },
  { icon: BarChart2, name: 'Data Science & AI Society', description: 'Explore the latest trends in data, analytics, and artificial intelligence through workshops and projects.' },
  { icon: Paintbrush, name: 'Arts & Culture Club', description: 'Celebrate diversity through art exhibitions, music performances, and cultural festivals.' },
  { icon: Globe, name: 'International Student Association', description: 'A community for international students to connect, share experiences, and support one another.' },
  { icon: Users, name: 'Leadership Development Group', description: 'Hone your leadership skills through targeted workshops, guest speakers, and community projects.' },
  { icon: Plus, name: 'Start Your Own Club!', description: 'Have an idea for a new club? We provide support and funding for student initiatives.' },
];

export default function ClubsPage() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'event-2');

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
              Clubs & Organizations
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
              Find your community. Pursue your passions. Grow as a leader.
            </p>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">
            Get Involved on Campus
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            Student clubs are the heart of our campus community. They are a fantastic way to meet like-minded peers, explore your interests outside the classroom, and develop valuable leadership and teamwork skills.
          </p>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {clubs.map((club) => (
            <Card key={club.name} className="flex flex-col">
              <CardHeader className="flex-row items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <club.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline text-xl">{club.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{club.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" disabled={club.name.startsWith('Start')}>Join Now</Button>
              </CardFooter>
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
}
