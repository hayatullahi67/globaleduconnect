
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Library, Wifi, Coffee, Users, MapPin, Building } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Campus Experience | AIMS Qualifications',
  description: 'Explore our state-of-the-art campus facilities and vibrant student community.',
};

const facilities = [
  { icon: Library, name: 'Digital Library', description: 'Access millions of academic journals, e-books, and research papers.' },
  { icon: Building, name: 'Modern Classrooms', description: 'Equipped with the latest technology for an interactive learning experience.' },
  { icon: Users, name: 'Collaboration Lounges', description: 'Spaces designed for group projects, discussions, and networking.' },
  { icon: Coffee, name: 'Student Café', description: 'Grab a coffee and a snack between classes.' },
  { icon: Wifi, name: 'Campus-wide WiFi', description: 'High-speed internet access across the entire campus.' },
  { icon: MapPin, name: 'Prime Location', description: 'Located in the heart of the city with easy access to transport and amenities.' },
];

export default function CampusPage() {
  const campusImage = PlaceHolderImages.find((img) => img.id === 'campus');
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'about-banner');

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
              Campus Experience
            </h1>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl font-bold text-primary">
              A Hub of Innovation and Collaboration
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our campus is more than just a place to study; it's a vibrant community where ideas flourish. Designed to foster collaboration and innovation, our state-of-the-art facilities provide the perfect environment for you to learn, grow, and connect.
            </p>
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
        </section>

        <section className="mt-24">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Our Facilities
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We provide a range of modern facilities to support your academic and personal needs.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <Card key={facility.name} className="text-center transition-shadow hover:shadow-lg">
                <CardHeader className="items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <facility.icon className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-semibold">{facility.name}</CardTitle>
                  <p className="mt-2 text-sm text-muted-foreground">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
