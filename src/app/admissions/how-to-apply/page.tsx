
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileUp, GraduationCap, User, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'How to Apply | AIMS Qualifications',
    description: 'A step-by-step guide to our simple and straightforward application process.',
};

const steps = [
  { 
    id: 1, 
    name: 'Prepare Your Documents', 
    icon: FileUp, 
    description: "Gather your academic transcripts, personal statement, and a copy of your passport or ID.",
    details: [
        "Official transcripts from all previous institutions.",
        "A compelling personal statement (500-700 words).",
        "Proof of English proficiency (if applicable).",
        "A valid government-issued ID or passport.",
    ]
  },
  { 
    id: 2, 
    name: 'Complete the Online Form', 
    icon: GraduationCap, 
    description: "Fill out our secure online application form with your personal and academic information.",
    details: [
        "Provide accurate personal details and contact information.",
        "List your academic history and qualifications.",
        "Select your desired programme of study.",
    ]
  },
  { 
    id: 3, 
    name: 'Submit & Await Decision', 
    icon: User,
    description: "Upload your documents, pay the application fee, and submit. You'll receive a decision within 2-4 weeks.",
    details: [
        "Upload all required documents in PDF format.",
        "Pay the non-refundable application fee via our secure portal.",
        "Our admissions team will review your application and notify you of their decision.",
    ]
  },
];

export default function HowToApplyPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            How to Apply
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">A Simple, 3-Step Process</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                Applying to AIMS Qualifications is straightforward. Follow the steps below to begin your journey with us. Our admissions team is available to help if you have any questions.
            </p>
        </section>

        <section className="mt-16">
            <div className="grid grid-cols-1 gap-12">
                {steps.map((step) => (
                    <Card key={step.id} className="overflow-hidden md:grid md:grid-cols-12 md:items-center">
                        <div className="p-8 md:col-span-5">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <span className="font-headline text-xl font-bold">{step.id}</span>
                                </div>
                                <h3 className="font-headline text-2xl font-bold text-primary">{step.name}</h3>
                            </div>
                            <p className="mt-4 text-muted-foreground">{step.description}</p>
                        </div>
                         <div className="bg-secondary p-8 md:col-span-7">
                            <h4 className="font-semibold">Checklist:</h4>
                             <ul className="mt-4 space-y-3">
                                {step.details.map((detail, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Card>
                ))}
            </div>
        </section>

         <section className="mt-24 rounded-lg bg-primary p-8 text-center text-primary-foreground">
             <h2 className="font-headline text-3xl font-bold">Ready to Get Started?</h2>
             <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                Begin your application now. The portal allows you to save your progress and complete it at your convenience.
             </p>
             <div className="mt-8">
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                    <Link href="/admissions/apply">Start Your Application</Link>
                </Button>
             </div>
        </section>
      </div>
    </div>
  );
}
