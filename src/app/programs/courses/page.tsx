
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Courses | AIMS Qualifications',
  description: 'Browse all courses and programs offered at AIMS Qualifications.',
};

const courseCategories = [
    "Accounting and Finance",
    "Aesthetics",
    "Artificial Intelligence",
    "Beauty and Complementary therapy",
    "Business Management and Leadership",
    "Child development and well being",
    "Cyber Security",
    "Education Management and Leadership",
    "Engineering",
    "Environment and Sustainability",
    "Fashion",
    "Health and Social Care",
    "Human Resource Management",
    "Information Technology",
    "Law"
];


export default function AllCoursesPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            All Courses
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
            <div className="text-center mb-12">
                <h2 className="font-headline text-3xl font-bold text-primary">Explore Our Fields of Study</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    Discover the diverse range of subjects and disciplines we offer to help you achieve your career goals.
                </p>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {courseCategories.map((category) => (
                    <Link href="#" key={category}>
                        <div className="group flex items-center justify-between rounded-lg border bg-card p-4 transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-lg">
                            <p className="font-medium">{category}</p>
                            <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary-foreground" />
                        </div>
                    </Link>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
