'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ProgramCard } from '@/components/program-card';
import { programs, type Program } from '@/lib/data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight, GraduationCap, Laptop, BookOpen, User, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Note: We can't export metadata from a 'use client' component.
// This should be moved to a layout or page file that is a Server Component if needed.
// For now, we will add it to the main layout.

const levels = ["All", ...Array.from(new Set(programs.map(p => p.level)))];
const modes = ["All", "On-campus", "Online"];

const levelCategories = [
    { name: 'Undergraduate', href: '/programs/undergraduate', icon: BookOpen },
    { name: 'Postgraduate', href: '/programs/postgraduate', icon: GraduationCap },
    { name: 'Diploma', href: '/programs/diploma', icon: User },
    { name: 'Doctorate', href: '/programs/doctorate', icon: Star },
    { name: 'Online', href: '/programs/online', icon: Laptop },
]

export default function ProgramsPage() {
    const [filteredPrograms, setFilteredPrograms] = useState<Program[]>(programs);
    const [level, setLevel] = useState('All');
    const [mode, setMode] = useState('All');
    const [search, setSearch] = useState('');

    const handleFilter = (key: 'level' | 'mode' | 'search', value: string) => {
        let newLevel = level;
        let newMode = mode;
        let newSearch = search;

        if (key === 'level') newLevel = value;
        if (key === 'mode') newMode = value;
        if (key === 'search') newSearch = value;

        setLevel(newLevel);
        setMode(newMode);
        setSearch(newSearch);

        let tempPrograms = programs.filter(p => {
            const levelMatch = newLevel === 'All' || p.level === newLevel;
            const modeMatch = newMode === 'All' || p.mode === newMode;
            const searchMatch = newSearch === '' || p.title.toLowerCase().includes(newSearch.toLowerCase());
            return levelMatch && modeMatch && searchMatch;
        });

        setFilteredPrograms(tempPrograms);
    };


  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Our Programs
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="mb-16 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">Browse by Program Level</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Find the perfect program for your academic and career aspirations.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {levelCategories.map((category) => (
              <Link href={category.href} key={category.name}>
                <Card className="group flex h-full flex-col items-center justify-center p-6 text-center transition-all hover:border-primary hover:shadow-lg">
                  <category.icon className="h-10 w-10 text-accent" />
                  <p className="mt-4 font-semibold">{category.name}</p>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section>
            <div className="text-center mb-8">
                <h2 className="font-headline text-3xl font-bold text-primary">Search All Programs</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    Use the filters below to find the program that fits your needs.
                </p>
            </div>
            <div className="mb-8 rounded-lg border bg-card p-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <Label htmlFor="search">Search Program</Label>
                  <Input id="search" placeholder="e.g. Business Administration" value={search} onChange={(e) => handleFilter('search', e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="level">Filter by Level</Label>
                  <Select value={level} onValueChange={(value) => handleFilter('level', value)}>
                    <SelectTrigger id="level">
                      <SelectValue placeholder="All Levels" />
                    </SelectTrigger>
                    <SelectContent>
                      {levels.map((l) => (
                        <SelectItem key={l} value={l}>
                          {l}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="mode">Filter by Mode</Label>
                  <Select value={mode} onValueChange={(value) => handleFilter('mode', value)}>
                    <SelectTrigger id="mode">
                      <SelectValue placeholder="All Modes" />
                    </SelectTrigger>
                    <SelectContent>
                      {modes.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {filteredPrograms.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredPrograms.map((program) => (
                  <ProgramCard key={program.id} program={program} />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center text-muted-foreground">
                 <h3 className="text-xl font-semibold">No programs found</h3>
                 <p>Try adjusting your search or filter criteria.</p>
              </div>
            )}
        </section>
      </div>
    </div>
  );
}
