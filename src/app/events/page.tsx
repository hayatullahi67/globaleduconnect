
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { events } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research & Events — AIMS Qualifications',
  description: 'Read research outputs, register for conferences, open days and webinars.',
};

export default function EventsPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Events & Webinars
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const image = PlaceHolderImages.find(
              (img) => img.id === event.imageId
            );
            return (
              <Card
                key={event.id}
                className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl"
              >
                {image && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">
                    {event.title}
                  </CardTitle>
                  <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline">Learn More</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
