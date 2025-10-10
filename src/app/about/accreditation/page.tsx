
import { whyChooseUsPageData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';
import { Building } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Accreditation & Partnerships | AIMS Qualifications',
    description: 'Learn about our international accreditations and partnerships with leading institutions.',
};

const partners = [
    "Global Tech Inc.",
    "Innovate Africa",
    "Pinnacle Corp.",
    "Quantum Solutions",
    "Starlight Ventures",
    "Nexus Industries",
    "Momentum Labs",
    "Apex Health",
    "Silverline Financial",
    "EcoBuilders Group"
];

export default function AccreditationPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Accreditation & Partnerships
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">
            Our Commitment to Quality
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Our commitment to quality is validated by leading international bodies and a network of prestigious partners.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsPageData.accreditations.map((acc, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-lg border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <acc.logo className="h-10 w-10 flex-shrink-0 text-accent" />
              <p className="font-semibold">{acc.name}</p>
            </div>
          ))}
        </div>
        
        <section className="mt-24">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-primary">Our Partners</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    We collaborate with leading organizations to enhance our curriculum and provide career opportunities.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
                {partners.map((partner, i) => (
                    <div key={i} className="flex items-center justify-center rounded-lg border bg-card p-6 transition-shadow hover:shadow-md">
                        <div className="flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:text-left">
                            <Building className="h-6 w-6 text-muted-foreground sm:h-8 sm:w-8" />
                            <p className="text-sm font-medium text-muted-foreground">{partner}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
