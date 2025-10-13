
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';
import { Target, Eye } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Leadership & Faculty | AIMS Qualifications',
    description: 'Meet the experienced leadership team and world-class faculty at AIMS Qualifications.',
};

const leadershipTeam = [
  { name: 'Dr. Evelyn Reed', role: 'President & CEO', imageId: 'testimonial-1' },
  { name: 'Prof. David Chen', role: 'Provost & Chief Academic Officer', imageId: 'testimonial-2' },
  { name: 'Ms. Fatima Hassan', role: 'Chief Operating Officer', imageId: 'testimonial-3' },
];

const facultyMembers = [
  { name: 'Dr. Kenji Tanaka', department: 'Computer Science', imageId: 'faculty-1' },
  { name: 'Prof. Maria Garcia', department: 'Business Administration', imageId: 'faculty-2' },
  { name: 'Dr. Samuel Adebayo', department: 'Data Science', imageId: 'faculty-3' },
  { name: 'Prof. Emily White', department: 'International Relations', imageId: 'faculty-4' },
  { name: 'Dr. Aarav Patel', department: 'Finance & Economics', imageId: 'faculty-5' },
  { name: 'Prof. Sofia Volkov', department: 'Art & Design', imageId: 'faculty-6' },
  { name: 'Dr. Li Wei', department: 'Engineering', imageId: 'faculty-7' },
  { name: 'Prof. James O\'Connell', department: 'Law & Ethics', imageId: 'faculty-8' },
];

export default function LeadershipPage() {
  const visionImage = PlaceHolderImages.find((img) => img.id === 'vision');
  const missionImage = PlaceHolderImages.find((img) => img.id === 'mission');

  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Leadership & Faculty
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Vision & Mission */}
        <section className="mb-24 space-y-24">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                <div>
                  <h2 className="font-headline text-3xl font-bold text-primary flex items-center gap-4">
                    <Eye className="h-8 w-8 text-accent" />
                    Our Vision
                  </h2>
                  <p className="mt-4 text-2xl font-light text-muted-foreground">
                    To be the leading catalyst in making world-class international education a tangible and accessible reality for every aspiring learner across Africa.
                  </p>
                </div>
                {visionImage && (
                    <div className="overflow-hidden rounded-lg shadow-lg">
                        <Image
                        src={visionImage.imageUrl}
                        alt={visionImage.description}
                        data-ai-hint={visionImage.imageHint}
                        width={800}
                        height={600}
                        className="h-full w-full object-cover"
                        />
                    </div>
                )}
            </div>
             <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                <div className="order-2 md:order-1">
                  {missionImage && (
                      <div className="overflow-hidden rounded-lg shadow-lg">
                          <Image
                          src={missionImage.imageUrl}
                          alt={missionImage.description}
                          data-ai-hint={missionImage.imageHint}
                          width={800}
                          height={600}
                          className="h-full w-full object-cover"
                          />
                      </div>
                  )}
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="font-headline text-3xl font-bold text-primary flex items-center gap-4">
                    <Target className="h-8 w-8 text-accent" />
                    Our Mission
                  </h2>
                  <p className="mt-4 text-2xl font-light text-muted-foreground">
                    We are dedicated to empowering students by providing clear and affordable pathways to study, work, and thrive abroad. Through expert guidance, financial support, and global partnerships, we turn international educational aspirations into success stories.
                  </p>
                </div>
            </div>
        </section>

        <section>
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Our Leadership Team
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Guiding our institution with vision and dedication to academic excellence.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadershipTeam.map((member) => {
              const image = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
                <Card key={member.name} className="text-center transition-shadow hover:shadow-lg">
                  <CardHeader>
                    {image && (
                      <div className="relative mx-auto h-32 w-32">
                        <Image
                          src={image.imageUrl}
                          alt={member.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
                    <p className="text-muted-foreground">{member.role}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mt-24">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">
              Our World-Class Faculty
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Learn from a global network of industry experts and respected academics.
            </p>
          </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {facultyMembers.map((member) => {
                  const image = PlaceHolderImages.find(p => p.id === member.imageId);
                  return (
                    <Card key={member.name} className="text-center transition-shadow hover:shadow-lg">
                        <CardHeader>
                           {image && (
                            <div className="relative mx-auto h-24 w-24">
                                <Image
                                src={image.imageUrl}
                                alt={member.name}
                                fill
                                className="rounded-full object-cover"
                                />
                            </div>
                            )}
                        </CardHeader>
                         <CardContent>
                            <h3 className="font-semibold">{member.name}</h3>
                            <p className="text-sm text-muted-foreground">{member.department}</p>
                        </CardContent>
                    </Card>
                  )
                })}
            </div>
        </section>
      </div>
    </div>
  );
}
