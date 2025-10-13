import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-home');

  return (
    <section className="relative w-full text-white">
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
        <div className="absolute inset-0 bg-primary/60"></div>
      </div>
      <div className="container relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[80vh] md:min-h-[90vh]">
        <h1 className="font-headline text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Empowering Africans to <br className="hidden md:block" />
          <span className="text-accent">Learn, Grow & Go Global</span>
        </h1>
        <p className="mt-6 max-w-3xl text-base text-gray-200 md:text-lg lg:text-xl">
           Unlock your potential with affordable UK qualifications, expert visa guidance, and a global career pathway. Your journey to international success starts here.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/admissions/apply">Apply Now</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
            <Link href="/programmes">Explore Programmes</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
