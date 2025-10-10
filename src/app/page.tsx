import { Hero } from '@/components/sections/home/hero';
import { InternshipSuccess } from '@/components/sections/home/internship-success';
import { OurMission } from '@/components/sections/home/our-mission';
import { PopularPrograms } from '@/components/sections/home/popular-programs';
import { Testimonials } from '@/components/sections/home/testimonials';
import { WhyChooseUs } from '@/components/sections/home/why-choose-us';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Hero />
      <PopularPrograms />
      <WhyChooseUs />
      <InternshipSuccess />
      <Testimonials />
      <section className="bg-primary py-16 text-center text-primary-foreground md:py-24">
        <div className="container">
          <h2 className="font-headline text-3xl font-bold">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Download our prospectus for detailed information on all our
            programmes and campus life.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <Link href="/resources/prospectus">Download Prospectus</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
