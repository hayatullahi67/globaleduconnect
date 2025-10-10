
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DownloadCloud, FileText } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Download Prospectus | AIMS Qualifications',
    description: 'Get your copy of the AIMS Qualifications prospectus for detailed information on all our programmes, campus life, and admissions.',
};

export default function ProspectusPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center text-center">
            <div>
                <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
                    Download Our Prospectus
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-gray-200">
                    Your comprehensive guide to AIMS Qualifications.
                </p>
            </div>
        </div>
      </div>
      <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center text-center">
                <FileText className="h-32 w-32 text-primary" />
                <h2 className="mt-6 font-headline text-2xl font-bold">What's Inside?</h2>
                <ul className="mt-4 list-disc list-inside text-muted-foreground text-left">
                    <li>Detailed programme information</li>
                    <li>Entry requirements and how to apply</li>
                    <li>Scholarship and funding opportunities</li>
                    <li>A glimpse into student life</li>
                    <li>Messages from our leadership</li>
                </ul>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Get Your Digital Copy</CardTitle>
                    <CardDescription>
                        Enter your details below and we'll email you a link to download the prospectus instantly.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" placeholder="John Doe" />
                        </div>
                        <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" placeholder="you@example.com" />
                        </div>
                        <Button className="w-full">
                            <DownloadCloud className="mr-2 h-4 w-4" />
                            Download Now
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
