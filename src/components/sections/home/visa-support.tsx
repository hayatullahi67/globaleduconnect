'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { visaSupportSteps } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function VisaSupport() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
            Visa & Study Abroad Support
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            Your journey to studying abroad, simplified. We provide expert guidance every step of the way, from application to arrival.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {visaSupportSteps.map((step) => (
            <Card key={step.title} className="text-center">
              <CardHeader className="items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button asChild size="lg">
                <Link href="/contact">Get Visa Assistance</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
