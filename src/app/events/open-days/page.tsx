
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, GraduationCap, MapPin, Video } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Open Days | AIMS Qualifications',
  description: 'Attend our virtual or on-campus open days to discover our programs, meet faculty, and tour our facilities.',
};

const openDays = [
    {
        type: "On-Campus",
        date: "Saturday, November 9, 2024",
        time: "10:00 AM - 2:00 PM",
        location: "Main Campus Auditorium",
        icon: GraduationCap,
        description: "Experience our campus firsthand. Meet faculty, chat with current students, and tour our state-of-the-art facilities."
    },
    {
        type: "Virtual",
        date: "Wednesday, November 20, 2024",
        time: "4:00 PM - 6:00 PM (GMT)",
        location: "Online",
        icon: Video,
        description: "Join us from anywhere in the world for a comprehensive virtual open day. Includes live Q&A sessions with admissions advisors."
    }
];

export default function OpenDaysPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Open Days
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Discover AIMS Qualifications</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                Our open days are the perfect opportunity to find out if AIMS is the right place for you. Whether you join us on campus or online, you'll get a feel for our community and have all your questions answered.
            </p>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {openDays.map(event => (
                <Card key={event.type} className="flex flex-col">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="font-headline text-2xl">{event.type} Open Day</CardTitle>
                             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                                <event.icon className="h-6 w-6" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground sm:flex-row sm:gap-4">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{event.date} | {event.time}</span>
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
                    <div className="p-6 pt-0">
                        <Button asChild><Link href="#">Register Your Interest</Link></Button>
                    </div>
                </Card>
            ))}
        </section>
      </div>
    </div>
  );
}
