
import { whyChooseUsPageData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Accreditation & Partnerships | AIMS Qualifications',
    description: 'Learn about our international accreditations and partnerships with leading institutions.',
};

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
              className="flex items-center gap-4 rounded-lg border bg-card p-6"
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
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex items-center justify-center p-4">
                        <div className="h-12 w-32 bg-muted rounded animate-pulse" />
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
