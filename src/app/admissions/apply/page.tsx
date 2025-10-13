
// For a real application, you would use react-hook-form and zod for validation
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Check, CreditCard, Plane, University, User, GraduationCap, FileUp } from 'lucide-react';
import { programs } from '@/lib/data';

const steps = [
  { id: 1, name: 'Personal Info', icon: User },
  { id: 2, name: 'Academic Info', icon: GraduationCap },
  { id: 3, name: 'Upload Documents', icon: FileUp },
];

export default function ApplicationPortalPage() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  
  return (
    <div className="bg-background">
        <div className="relative h-64 w-full bg-primary">
            <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
                <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
                    Application Portal
                </h1>
            </div>
        </div>

        <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
            <Card>
                <CardHeader>
                    <CardTitle>Application Form</CardTitle>
                    <CardDescription>
                        Complete the form below to begin your journey with AIMS Qualifications. You can save your progress and return later.
                    </CardDescription>
                    <nav aria-label="Progress" className="pt-4">
                        <ol role="list" className="flex items-center">
                            {steps.map((step, stepIdx) => (
                            <li key={step.name} className="relative flex-1">
                                <div className="flex items-center">
                                <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${currentStep >= step.id ? 'bg-primary' : 'bg-muted'}`}>
                                    {currentStep > step.id ? <Check className="h-6 w-6 text-white" /> : <step.icon className={`h-6 w-6 ${currentStep === step.id ? 'text-primary' : 'text-muted-foreground'}`}/>}
                                </span>
                                <span className={`ml-4 text-sm font-medium ${currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'}`}>{step.name}</span>
                                </div>
                                {stepIdx !== steps.length - 1 ? (
                                <div className="absolute inset-0 left-5 top-4 -z-10 mt-2.5 h-0.5 w-full bg-gray-200" aria-hidden="true" />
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
                
                <CardFooter className="flex justify-between">
                    <Button variant="outline" onClick={handlePrev} disabled={currentStep === 1}>Previous</Button>
                    {currentStep < steps.length ? (
                        <Button onClick={handleNext}>Next</Button>
                    ) : (
                        <Button>Submit Application</Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
