import { Globe } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-primary ${className}`}>
      <Globe className="h-8 w-8" />
      <span className="font-headline text-2xl font-bold">
        AIMS Qualifications
      </span>
    </div>
  );
}
