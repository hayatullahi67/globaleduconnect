'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  getPersonalizedProgramRecommendations,
  type PersonalizedProgramRecommendationsOutput,
} from '@/ai/flows/personalized-program-recommendations';
import { LoaderCircle, Wand2, Sparkles } from 'lucide-react';
import { useForm, SubmitHandler } from 'react-hook-form';

type Inputs = {
  background: string;
  interests: string;
  careerGoals: string;
};

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<PersonalizedProgramRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await getPersonalizedProgramRecommendations(data);
      setRecommendations(result);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      // You could show a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center text-center">
          <div>
            <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
              Find Your Perfect Program
            </h1>
            <p className="mt-4 text-lg text-gray-200">
              Let our AI guide you to the best program for your goals.
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Card>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                <Wand2 className="h-6 w-6 text-accent" />
                AI Program Advisor
              </CardTitle>
              <CardDescription>
                Tell us about yourself, and we'll suggest programs tailored for
                you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="background">Your Background</Label>
                <Textarea
                  id="background"
                  placeholder="e.g., Bachelor's in Marketing, 3 years as a sales associate..."
                  {...register('background', { required: 'This field is required' })}
                />
                {errors.background && <p className="text-sm text-destructive mt-1">{errors.background.message}</p>}
              </div>
              <div>
                <Label htmlFor="interests">Your Interests</Label>
                <Textarea
                  id="interests"
                  placeholder="e.g., Technology, AI, sustainable business, leading teams..."
                  {...register('interests', { required: 'This field is required' })}
                />
                 {errors.interests && <p className="text-sm text-destructive mt-1">{errors.interests.message}</p>}
              </div>
              <div>
                <Label htmlFor="careerGoals">Your Career Goals</Label>
                <Textarea
                  id="careerGoals"
                  placeholder="e.g., Become a data scientist, start my own tech company, move into a C-level role..."
                  {...register('careerGoals', { required: 'This field is required' })}
                />
                 {errors.careerGoals && <p className="text-sm text-destructive mt-1">{errors.careerGoals.message}</p>}
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Get Recommendations'
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>

        {isLoading && (
            <div className="text-center p-8">
                <LoaderCircle className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-2 text-muted-foreground">Our AI is thinking...</p>
            </div>
        )}

        {recommendations && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                 <Sparkles className="h-6 w-6 text-accent"/>
                 Your Personalized Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold">Recommended Programs:</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {recommendations.programRecommendations.map((prog, i) => (
                    <li key={i}>{prog}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Reasoning:</h3>
                <p className="mt-2 text-muted-foreground">
                  {recommendations.reasoning}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
