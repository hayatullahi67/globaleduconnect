import { Hero } from '@/components/sections/home/hero';
import { InternshipSuccess } from '@/components/sections/home/internship-success';
import { OurMission } from '@/components/sections/home/our-mission';
import { PopularPrograms } from '@/components/sections/home/popular-programs';
import { Testimonials } from '@/components/sections/home/testimonials';
import { WhyChooseUs } from '@/components/sections/home/why-choose-us';

export default function Home() {
  return (
    <>
      <Hero />
      <OurMission />
      <PopularPrograms />
      <WhyChooseUs />
      <InternshipSuccess />
      <Testimonials />
    </>
  );
}
