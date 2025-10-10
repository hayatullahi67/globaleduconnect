import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, DollarSign, GraduationCap } from 'lucide-react';
import { type Program } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type ProgramCardProps = {
  program: Program;
};

export function ProgramCard({ program }: ProgramCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === program.imageId);
  const programUrl = `/programs/${program.level.toLowerCase()}/${program.slug}`;

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Link href={programUrl}>
            <Image
              src={image?.imageUrl ?? `https://picsum.photos/seed/${program.id}/600/400`}
              alt={image?.description ?? program.title}
              data-ai-hint={image?.imageHint ?? 'education university'}
              fill
              className="object-cover"
            />
          </Link>
           <Badge variant="secondary" className="absolute right-3 top-3">{program.level}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <CardTitle className="font-headline text-xl leading-tight">
          <Link
            href={programUrl}
            className="hover:text-primary"
          >
            {program.title}
          </Link>
        </CardTitle>
        <div className="mt-4 flex flex-grow flex-col space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-accent" />
            <span>{program.mode}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" />
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-accent" />
            <span>${program.tuitionFee.toLocaleString()} / year</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full" variant="outline">
          <Link href={programUrl}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
