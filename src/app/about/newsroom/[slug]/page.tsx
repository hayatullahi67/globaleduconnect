
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { newsItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Calendar, Tag } from 'lucide-react';
import type { Metadata } from 'next';

type NewsArticlePageProps = {
  params: { slug: string };
};

export async function generateMetadata({ params }: NewsArticlePageProps): Promise<Metadata> {
  const article = newsItems.find(item => item.slug === params.slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} | AIMS Qualifications`,
    description: article.content.substring(0, 160) + '...',
  };
}


export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const article = newsItems.find((item) => item.slug === params.slug);

  if (!article) {
    notFound();
  }
  
  const image = PlaceHolderImages.find((img) => img.id === article.imageId);

  return (
    <div className="bg-background">
      {image && (
         <div className="relative h-80 w-full bg-primary">
          <Image
            src={image.imageUrl}
            alt={article.title}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover opacity-30"
          />
          <div className="container relative z-10 flex h-full max-w-4xl flex-col justify-end pb-12">
            <Badge variant="secondary" className="mb-2 w-fit">{article.category}</Badge>
            <h1 className="font-headline text-4xl font-bold text-white md:text-5xl">
              {article.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-200">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <p>{article.content}</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.
          </p>
          <p>
             Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet.
          </p>
        </article>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return newsItems.map((item) => ({
    slug: item.slug,
  }));
}
