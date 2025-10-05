'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Render a neutral state on the server and first client render
  if (!isClient) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-7xl items-center justify-between">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6" />
          </Link>
          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="h-9 w-24 animate-pulse rounded-md bg-muted"></div>
            <div className="h-9 w-24 animate-pulse rounded-md bg-muted"></div>
          </div>
        </div>
      </header>
    );
  }

  // After hydration, render the appropriate content based on screen size
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6" />
        </Link>
        
        {isMobile ? (
          // Mobile navigation
          <div className="flex flex-1 items-center justify-end">
            <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full max-w-xs pr-0">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b px-6 py-4">
                    <Logo />
                  </div>
                  <nav className="flex flex-col gap-4 p-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setSheetOpen(false)}
                        className={cn(
                          'text-lg font-medium transition-colors hover:text-primary',
                          pathname === link.href
                            ? 'text-primary'
                            : 'text-foreground/80'
                        )}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto flex flex-col gap-4 border-t p-6">
                     <Button asChild className="w-full" onClick={() => setSheetOpen(false)}>
                      <Link href="/admissions">Apply Now</Link>
                    </Button>
                    <Button asChild className="w-full" variant="outline" onClick={() => setSheetOpen(false)}>
                      <Link href="/login">Student Login</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          // Desktop navigation
          <div className="flex flex-1 items-center justify-end gap-4">
            <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'transition-colors hover:text-primary',
                    pathname === link.href ? 'text-primary' : 'text-foreground/60'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <Button asChild variant="outline">
                <Link href="/login">Student Login</Link>
              </Button>
              <Button asChild>
                <Link href="/admissions">Apply Now</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}