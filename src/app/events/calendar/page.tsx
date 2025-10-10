
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { events } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Events Calendar — AIMS Qualifications',
  description: 'Join our online and on-campus events, from webinars and workshops to open days and global summits.',
};

export default function EventsCalendarPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Events Calendar
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Upcoming Events</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                Connect with our community, learn from experts, and discover what makes AIMS Qualifications unique. Explore our upcoming webinars, workshops, and campus events.
            </p>
        </section>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                  <div className="relative h-56 w-full">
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
                  <div className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground sm:flex-row sm:gap-4">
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
                  <p className="text-muted-foreground line-clamp-3">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" asChild>
                    <Link href="#"><Ticket className="mr-2 h-4 w-4" />Register Now</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
