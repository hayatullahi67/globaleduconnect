'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { scholarships } from '@/lib/data';
import { Award } from 'lucide-react';
import Link from 'next/link';

export function Scholarships() {
    return (
        <section className="bg-secondary py-16 md:py-24">
            <div className="container mx-auto max-w-7xl">
                 <div className="mb-12 text-center">
                    <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
                        Grants & Scholarships
                    </h2>
                    <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                        We are committed to making education affordable. Explore our generous funding opportunities for talented students.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {scholarships.map(scholarship => (
                        <Card key={scholarship.name} className="flex flex-col border-accent/50 shadow-lg">
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                    <Award className="h-10 w-10 text-accent" />
                                    <CardTitle className="font-headline text-xl">{scholarship.name}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-3xl font-bold text-primary">{scholarship.amount}</p>
                                <p className="mt-2 text-muted-foreground">{scholarship.eligibility}</p>
                            </CardContent>
                            <div className="p-6 pt-0">
                               <Button variant="outline" asChild><Link href="/admissions/fees-and-scholarships">Learn More</Link></Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
