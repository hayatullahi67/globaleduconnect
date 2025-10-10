
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, LinkIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Publications | AIMS Qualifications',
  description: 'Explore research papers, articles, and publications from our world-class faculty and students.',
};

const publications = [
    {
        title: "The Impact of AI on Financial Markets in Developing Nations",
        authors: "Dr. Kenji Tanaka, Prof. Maria Garcia",
        journal: "Journal of Global Finance, Vol. 18, Issue 2",
        date: "August 2024",
        link: "#",
    },
    {
        title: "Sustainable Business Models for the Circular Economy",
        authors: "Dr. Samuel Adebayo",
        journal: "International Journal of Business Sustainability, Vol. 9, Issue 4",
        date: "July 2024",
        link: "#",
    },
    {
        title: "Cross-Cultural Leadership in Multinational Teams",
        authors: "Prof. Emily White, Dr. Li Wei",
        journal: "Annals of International Relations, Vol. 32, Issue 1",
        date: "May 2024",
        link: "#",
    }
];

export default function PublicationsPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Our Publications
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Driving Knowledge Forward</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                Our faculty and students are at the forefront of research in their fields. Explore their latest contributions to academic and industry discourse.
            </p>
        </section>

        <section className="mt-16 space-y-8">
            {publications.map((pub, index) => (
                <Card key={index}>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{pub.title}</CardTitle>
                        <CardDescription>{pub.authors}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center text-sm text-muted-foreground">
                             <p>{pub.journal} | {pub.date}</p>
                             <div className="mt-4 sm:mt-0">
                                <Button variant="outline" asChild>
                                    <Link href={pub.link} target="_blank">
                                        <Download className="mr-2 h-4 w-4" />
                                        Download PDF
                                    </Link>
                                </Button>
                             </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </section>
      </div>
    </div>
  );
}
