import { Hero } from '@/components/sections/home/hero';
import { PopularPrograms } from '@/components/sections/home/popular-programs';
import { WhyChooseUs } from '@/components/sections/home/why-choose-us';
import { VisaSupport } from '@/components/sections/home/visa-support';
import { Scholarships } from '@/components/sections/home/scholarships';
import { Testimonials } from '@/components/sections/home/testimonials';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Hero />
      <PopularPrograms />
      <WhyChooseUs />
      <VisaSupport />
      <Scholarships />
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
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/admissions/apply">Apply Now</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <Link href="/resources/prospectus">Download Prospectus</Link>
            </Button>
             <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Request Visa Help</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
