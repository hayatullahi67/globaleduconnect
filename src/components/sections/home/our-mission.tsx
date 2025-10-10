import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function OurMission() {
  const missionImage = PlaceHolderImages.find((img) => img.id === 'mission');

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
            Our Mission & Vision
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            To make high-quality international education accessible and
            affordable for aspiring individuals across the globe,
            empowering them to achieve their academic and professional goals.
          </p>
          <ul className="mt-6 space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
              <span>
                Provide a diverse range of accredited programmes from diplomas to
                doctorates.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
              <span>
                Foster a global community of learners, leaders, and innovators.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
              <span>
                Bridge the gap between education and career success through practical, industry-relevant training.
              </span>
            </li>
          </ul>
           <div className="mt-8">
            <Button asChild>
                <Link href="/about">Learn More About AIMS</Link>
            </Button>
        </div>
        </div>
        <div className="order-1 md:order-2">
          {missionImage && (
            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src={missionImage.imageUrl}
                alt={missionImage.description}
                data-ai-hint={missionImage.imageHint}
                width={800}
                height={600}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
