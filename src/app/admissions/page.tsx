// For a real application, you would use react-hook-form and zod for validation
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, CreditCard, Plane, University, User, GraduationCap, FileUp } from 'lucide-react';
import { programs } from '@/lib/data';

const steps = [
  { id: 1, name: 'Personal Info', icon: User },
  { id: 2, name: 'Academic Info', icon: GraduationCap },
  { id: 3, name: 'Upload Documents', icon: FileUp },
];

export default function AdmissionsPage() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  
  return (
    <div className="bg-background">
        <div className="relative h-64 w-full bg-primary">
            <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
                <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
                Admissions
                </h1>
            </div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex-row items-center gap-4">
                        <Plane className="w-8 h-8 text-accent"/>
                        <CardTitle className="font-headline">Visa Support</CardTitle>
                    </CardHeader>
                    <CardContent><p className="text-muted-foreground">We provide comprehensive assistance to international students for a smooth visa application process.</p></CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex-row items-center gap-4">
                        <CreditCard className="w-8 h-8 text-accent"/>
                        <CardTitle className="font-headline">Pay Online</CardTitle>
                    </CardHeader>
                    <CardContent><p className="text-muted-foreground">Our secure online portal makes paying tuition and fees simple and convenient from anywhere in the world.</p></CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex-row items-center gap-4">
                        <University className="w-8 h-8 text-accent"/>
                        <CardTitle className="font-headline">Schedule a Tour</CardTitle>
                    </CardHeader>
                    <CardContent><p className="text-muted-foreground">Visit our campus to experience our vibrant community and state-of-the-art facilities firsthand.</p></CardContent>
                </Card>
            </section>
        
            <section className="mt-24">
                <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold text-primary">How to Apply</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        Follow our simple 3-step process to begin your journey with GlobalEduConnect.
                    </p>
                </div>
                
                <Card className="mt-12">
                    <CardHeader>
                        <nav aria-label="Progress">
                            <ol role="list" className="flex items-center">
                                {steps.map((step, stepIdx) => (
                                <li key={step.name} className="relative flex-1">
                                    <div className="flex items-center">
                                    <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${currentStep >= step.id ? 'bg-primary' : 'bg-muted'}`}>
                                        {currentStep > step.id ? <Check className="h-6 w-6 text-white" /> : <step.icon className={`h-6 w-6 ${currentStep === step.id ? 'text-primary-foreground' : 'text-muted-foreground'}`}/>}
                                    </span>
                                    <span className={`ml-4 text-sm font-medium ${currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'}`}>{step.name}</span>
                                    </div>
                                    {stepIdx !== steps.length - 1 ? (
                                    <div className="absolute inset-0 left-5 top-4 -z-10 h-0.5 w-full bg-gray-200" aria-hidden="true" />
                                    ) : null}
                                </li>
                                ))}
                            </ol>
                        </nav>
                    </CardHeader>

                    <CardContent>
                        <form className="mt-8">
                            {currentStep === 1 && (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div><Label htmlFor="firstName">First Name</Label><Input id="firstName" /></div>
                                    <div><Label htmlFor="lastName">Last Name</Label><Input id="lastName" /></div>
                                    <div className="sm:col-span-2"><Label htmlFor="email">Email Address</Label><Input id="email" type="email" /></div>
                                    <div><Label htmlFor="phone">Phone Number</Label><Input id="phone" type="tel" /></div>
                                    <div><Label htmlFor="country">Country of Residence</Label><Input id="country"/></div>
                                </div>
                            )}
                            {currentStep === 2 && (
                                <div className="grid grid-cols-1 gap-6">
                                     <div>
                                        <Label htmlFor="program">Program of Interest</Label>
                                        <Select>
                                            <SelectTrigger id="program"><SelectValue placeholder="Select a program" /></SelectTrigger>
                                            <SelectContent>{programs.map(p => <SelectItem key={p.id} value={p.slug}>{p.title}</SelectItem>)}</SelectContent>
                                        </Select>
                                    </div>
                                    <div><Label htmlFor="school">Previous Institution</Label><Input id="school" /></div>
                                    <div><Label htmlFor="qualification">Highest Qualification</Label><Input id="qualification" /></div>
                                </div>
                            )}
                            {currentStep === 3 && (
                                <div className="space-y-6">
                                    <div><Label htmlFor="transcript">Academic Transcript</Label><Input id="transcript" type="file" /></div>
                                    <div><Label htmlFor="passport">Passport/ID</Label><Input id="passport" type="file" /></div>
                                    <div><Label htmlFor="statement">Personal Statement</Label><Textarea id="statement" /></div>
                                </div>
                            )}
                        </form>
                    </CardContent>
                    
                    <div className="flex justify-between p-6">
                        <Button variant="outline" onClick={handlePrev} disabled={currentStep === 1}>Previous</Button>
                        {currentStep < steps.length ? (
                            <Button onClick={handleNext}>Next</Button>
                        ) : (
                            <Button>Submit Application</Button>
                        )}
                    </div>
                </Card>
            </section>
        </div>
    </div>
  );
}
