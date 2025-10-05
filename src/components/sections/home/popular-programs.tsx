import Link from 'next/link';
import { programs } from '@/lib/data';
import { ProgramCard } from '@/components/program-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function PopularPrograms() {
  const popularPrograms = programs.slice(0, 3);

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
            Popular Programs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Explore our most sought-after programs, designed to equip you with
            the skills for a successful global career.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {popularPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/programs">
              Explore All Programs <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
