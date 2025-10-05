'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6" />
        </Link>

        {isClient && !isMobile ? (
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
        ) : <div className="flex-1" /> /* Empty div to push buttons to the right */}

        <div className="flex items-center gap-4">
          {isClient && !isMobile ? (
            <>
              <Button asChild className="hidden md:inline-flex" variant="outline">
                <Link href="/login">Student Login</Link>
              </Button>
              <Button asChild>
                <Link href="/admissions">Apply Now</Link>
              </Button>
            </>
          ) : (
             isClient && (
              <>
                 <Button asChild>
                  <Link href="/admissions">Apply Now</Link>
                </Button>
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
                    <div className="mt-auto border-t p-6">
                      <Button asChild className="w-full" variant="outline" onClick={() => setSheetOpen(false)}>
                        <Link href="/login">Student Login</Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
              </>
             )
          )}
        </div>
      </div>
    </header>
  );
}
