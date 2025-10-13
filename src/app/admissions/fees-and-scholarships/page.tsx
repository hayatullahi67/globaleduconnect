
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { programs } from '@/lib/data';
import { Award, Banknote, GraduationCap } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Fees & Scholarships | AIMS Qualifications',
    description: 'Information on tuition fees, payment plans, and available financial aid.',
};

const scholarships = [
    { name: 'Global Leader Scholarship', amount: 'Up to 50% of tuition', eligibility: 'Exceptional leadership potential and academic excellence.' },
    { name: 'Women in Tech Scholarship', amount: '$5,000', eligibility: 'For female students enrolling in technology-related programmes.' },
    { name: 'African Innovator Grant', amount: '$2,500', eligibility: 'For students from Africa with innovative ideas for social impact.' },
];

export default function FeesAndScholarshipsPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Fees & Scholarships
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        <section>
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-primary">Programme Tuition Fees</h2>
                <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                    We are committed to providing affordable, high-quality education. Below is a summary of our annual tuition fees. Payment plans are available.
                </p>
            </div>
            <Card className="mt-8">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead><GraduationCap className="inline-block mr-2 h-5 w-5" />Programme</TableHead>
                            <TableHead><Banknote className="inline-block mr-2 h-5 w-5" />Annual Tuition Fee</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {programs.map(program => (
                            <TableRow key={program.id}>
                                <TableCell className="font-medium">{program.title}</TableCell>
                                <TableCell>${program.tuitionFee.toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>
        </section>

        <section className="mt-24">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-primary">Scholarships & Financial Aid</h2>
                <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                    We offer a range of scholarships to support talented and deserving students from around the world. Explore our current opportunities below.
                </p>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {scholarships.map(scholarship => (
                    <Card key={scholarship.name} className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <Award className="h-8 w-8 text-accent" />
                                <CardTitle className="font-headline">{scholarship.name}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-2xl font-bold text-primary">{scholarship.amount}</p>
                            <p className="mt-2 text-muted-foreground">{scholarship.eligibility}</p>
                        </CardContent>
                        <div className="p-6 pt-0">
                           <Button variant="outline" asChild><Link href="/contact">Learn More</Link></Button>
                        </div>
                    </Card>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
}
