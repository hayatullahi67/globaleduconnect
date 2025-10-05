import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-home');

  return (
    <section className="relative h-[70vh] w-full text-white">
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 bg-primary/40"></div>
      </div>
      <div className="container relative z-10 flex h-full max-w-7xl flex-col items-center justify-center text-center">
        <h1 className="font-headline text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
          Advance Your Career with
          <br />
          <span className="text-accent">Affordable</span> Global Education
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-200 md:text-xl">
          Join a diverse community of learners from around the world and unlock
          your potential with our internationally recognized programs.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/admissions">Apply Now</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
            <Link href="/programs">Explore Programs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
