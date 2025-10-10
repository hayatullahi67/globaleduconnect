import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { programs } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Calendar,
  DollarSign,
  GraduationCap,
  ListChecks,
  Target,
  BookOpen,
  Info,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import type { Metadata } from 'next';

type ProgramDetailPageProps = {
  params: {
    level: string;
    slug: string;
  };
};

export async function generateMetadata({ params }: ProgramDetailPageProps): Promise<Metadata> {
  const program = programs.find((p) => p.level.toLowerCase() === params.level && p.slug === params.slug);

  if (!program) {
    return {
      title: 'Program Not Found',
    };
  }

  return {
    title: `${program.title} | AIMS Qualifications`,
    description: program.overview.substring(0, 160) + '...',
  };
}

export default function ProgramDetailPage({ params }: ProgramDetailPageProps) {
  const program = programs.find((p) => p.level.toLowerCase() === params.level && p.slug === params.slug);

  if (!program) {
    notFound();
  }

  const bannerImage = PlaceHolderImages.find(
    (img) => img.id === 'program-detail-banner'
  );

  return (
    <div className="bg-background">
      {bannerImage && (
        <div className="relative h-72 w-full bg-primary">
          <Image
            src={bannerImage.imageUrl}
            alt={bannerImage.description}
            data-ai-hint={bannerImage.imageHint}
            fill
            className="object-cover opacity-30"
          />
          <div className="container relative z-10 flex h-full max-w-7xl flex-col justify-center">
            <Badge variant="secondary" className="w-fit">
              {program.level}
            </Badge>
            <h1 className="mt-2 font-headline text-4xl font-bold text-white md:text-5xl">
              {program.title}
            </h1>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                <TabsTrigger value="overview"><Info className="mr-2 h-4 w-4"/>Overview</TabsTrigger>
                <TabsTrigger value="curriculum"><BookOpen className="mr-2 h-4 w-4"/>Curriculum</TabsTrigger>
                <TabsTrigger value="requirements"><ListChecks className="mr-2 h-4 w-4"/>Requirements</TabsTrigger>
                <TabsTrigger value="careers"><Target className="mr-2 h-4 w-4"/>Careers</TabsTrigger>
              </TabsList>
              <Card className="mt-4">
                <CardContent className="p-6">
                <TabsContent value="overview">
                    <h3 className="font-headline text-2xl font-semibold">Program Overview</h3>
                    <p className="mt-4 text-muted-foreground">{program.overview}</p>
                </TabsContent>
                <TabsContent value="curriculum">
                    <h3 className="font-headline text-2xl font-semibold">Curriculum</h3>
                    <ul className="mt-4 space-y-4">
                    {program.curriculum.map((item, index) => (
                        <li key={index} className="rounded-md border p-4">
                            <p className="font-semibold">{item.module}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </li>
                    ))}
                    </ul>
                </TabsContent>
                <TabsContent value="requirements">
                    <h3 className="font-headline text-2xl font-semibold">Admission Requirements</h3>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                    {program.admissionRequirements.map((req, index) => (
                        <li key={index}>{req}</li>
                    ))}
                    </ul>
                </TabsContent>
                <TabsContent value="careers">
                    <h3 className="font-headline text-2xl font-semibold">Career Opportunities</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                    {program.careerOpportunities.map((career, index) => (
                        <Badge key={index} variant="outline">{career}</Badge>
                    ))}
                    </div>
                </TabsContent>
                </CardContent>
              </Card>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">
                  Quick Facts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-semibold text-foreground">${program.tuitionFee.toLocaleString()}</p>
                    <p className="text-sm">per year</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-semibold text-foreground">{program.duration}</p>
                     <p className="text-sm">Duration</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-semibold text-foreground">{program.mode}</p>
                    <p className="text-sm">Delivery Mode</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Button asChild size="lg" className="w-full">
              <Link href="/admissions">Apply Now</Link>
            </Button>
             <Button asChild size="lg" variant="secondary" className="w-full">
              <Link href="/recommendations">Get Recommendation</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return programs.map((program) => ({
      level: program.level.toLowerCase(),
      slug: program.slug,
    }));
}
