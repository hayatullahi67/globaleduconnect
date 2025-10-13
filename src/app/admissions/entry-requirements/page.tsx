
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { programs } from '@/lib/data';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Entry Requirements | AIMS Qualifications',
    description: 'Find out the academic and language requirements for your chosen programme.',
};

export default function EntryRequirementsPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Entry Requirements
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Your Path to Admission</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                We have specific academic and language proficiency requirements to ensure you are well-prepared for our rigorous programmes. Find the requirements for your desired level of study below.
            </p>
        </section>

        <section className="mt-16 space-y-12">
            {Object.entries(programs.reduce((acc, p) => {
                if (!acc[p.level]) acc[p.level] = [];
                acc[p.level].push(...p.admissionRequirements);
                return acc;
            }, {} as Record<string, string[]>)).map(([level, reqs]) => (
                <Card key={level}>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">{level} Programmes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {[...new Set(reqs)].map((req, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <Check className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                                    <span>{req}</span>
                                </li>
                            ))}
                             <li className="flex items-start gap-3">
                                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                                <span>Proof of English proficiency (e.g., IELTS, TOEFL) may be required for non-native speakers.</span>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            ))}
        </section>
      </div>
    </div>
  );
}
