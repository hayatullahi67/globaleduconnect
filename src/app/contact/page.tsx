import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'contact-map');

  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Contact Us
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div>
            <h2 className="font-headline text-3xl font-bold text-primary">
              Get in Touch
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have questions about our programs, admissions, or anything else?
              We're here to help.
            </p>
            <form className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Inquiry about MBA program" />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  rows={5}
                />
              </div>
              <div>
                <Button type="submit" className="w-full sm:w-auto">
                  Send Message
                </Button>
              </div>
            </form>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="font-headline text-2xl font-bold text-primary">
                Contact Information
              </h3>
              <div className="mt-4 space-y-4 text-muted-foreground">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                  <span>123 Education Lane, Knowledge City, 10101</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 flex-shrink-0 text-accent" />
                  <a href="tel:+1234567890" className="hover:text-primary">
                    +1 (234) 567-890
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 flex-shrink-0 text-accent" />
                  <a href="mailto:info@globaledu.com" className="hover:text-primary">
                    info@globaledu.com
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-headline text-2xl font-bold text-primary">
                Our Location
              </h3>
              <div className="mt-4 overflow-hidden rounded-lg shadow-md">
                {mapImage && (
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    data-ai-hint={mapImage.imageHint}
                    width={600}
                    height={450}
                    className="w-full"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
