
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  Briefcase,
  HeartHandshake,
  Lightbulb,
} from 'lucide-react';
import Link from 'next/link';

const lifeSections = [
    {
        icon: Users,
        title: "Campus Experience",
        description: "Immerse yourself in a vibrant and diverse community with students from over 50 countries. Our modern campus is a hub of activity and collaboration.",
    },
    {
        icon: Briefcase,
        title: "Internship Opportunities",
        description: "We connect you with our network of global partners for exclusive internships, providing real-world experience to launch your career.",
    },
    {
        icon: HeartHandshake,
        title: "Support & Guidance",
        description: "From academic advisors to career counselors, our dedicated team is here to support you at every step of your journey.",
    },
    {
        icon: Lightbulb,
        title: "Student Activities",
        description: "Join clubs, attend workshops, and participate in cultural events. There's always something happening at GlobalEduConnect.",
    }
]

export default function StudentLifePage() {
  const lifeImage = PlaceHolderImages.find((img) => img.id === 'student-life');

  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Student Life
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary">
                More Than Just a Degree
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                At AIMS Qualifications, your education extends beyond the classroom. We provide a holistic experience designed to foster personal growth, professional development, and lifelong connections.
              </p>
               <div className="mt-8">
                  <Button asChild>
                    <Link href="/login">Student Portal Login</Link>
                  </Button>
                </div>
            </div>
            <div>
              {lifeImage && (
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={lifeImage.imageUrl}
                    alt={lifeImage.description}
                    data-ai-hint={lifeImage.imageHint}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
        </section>
        
        <section className="mt-24">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {lifeSections.map((section) => (
                    <Card key={section.title} className="text-center hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                                <section.icon className="h-6 w-6" />
                            </div>
                            <CardTitle className="font-headline pt-2">{section.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{section.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
}
