
import { programs, type Program } from '@/lib/data';
import { ProgramCard } from '@/components/program-card';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

type ProgramLevelPageProps = {
  params: {
    level: string;
  };
};

// Capitalize first letter for titles
function capitalize(s: string) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}

export async function generateMetadata({ params }: ProgramLevelPageProps): Promise<Metadata> {
  const level = capitalize(params.level);
  const validLevels = Array.from(new Set(programs.map(p => p.level.toLowerCase())));
  
  if (!validLevels.includes(params.level)) {
    return {
        title: 'Programs'
    }
  }

  return {
    title: `${level} Programmes | AIMS Qualifications`,
    description: `Explore all ${level} programmes offered at AIMS Qualifications.`,
  };
}


export default function ProgramLevelPage({ params }: ProgramLevelPageProps) {
  const level = capitalize(params.level);
  const filteredPrograms = programs.filter(p => p.level.toLowerCase() === params.level);

  if (filteredPrograms.length === 0) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            {level} Programmes
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
         <p className="mb-8 text-center text-lg text-muted-foreground">
            Browse our selection of {level.toLowerCase()} courses.
         </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const levels = new Set(programs.map(p => p.level.toLowerCase()));
  return Array.from(levels).map(level => ({ level }));
}
