'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown, X } from 'lucide-react';
import { useState, useEffect } from 'react';

import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const NavContent = ({ isMobile = false }) => (
    <>
      {navLinks.map((link) =>
        link.subLinks && !isMobile ? (
          <DropdownMenu key={link.name}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  'transition-colors hover:text-primary',
                  pathname.startsWith(link.href)
                    ? 'text-primary'
                    : 'text-foreground/60'
                )}
              >
                {link.name}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {link.subLinks.map((subLink) => (
                <DropdownMenuItem key={subLink.name} asChild>
                  <Link href={subLink.href}>{subLink.name}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : link.subLinks && isMobile ? (
          <Collapsible key={link.name} className="w-full">
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md py-2 text-lg font-medium">
              {link.name}
              <ChevronDown className="h-5 w-5" />
            </CollapsibleTrigger>
            <CollapsibleContent className="pl-4">
              {link.subLinks.map((subLink) => (
                <Link
                  key={subLink.name}
                  href={subLink.href}
                  onClick={() => setSheetOpen(false)}
                  className="block py-2 text-base text-foreground/80"
                >
                  {subLink.name}
                </Link>
              ))}
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => isMobile && setSheetOpen(false)}
            className={cn(
              'transition-colors hover:text-primary',
              isMobile
                ? 'block w-full rounded-md py-2 text-lg font-medium'
                : 'text-sm font-medium',
              pathname === link.href ? 'text-primary' : 'text-foreground/80'
            )}
          >
            {link.name}
          </Link>
        )
      )}
    </>
  );

  const DesktopNav = () => (
    <nav className="hidden items-center gap-2 text-sm font-medium md:flex">
      <NavContent />
    </nav>
  );

  const MobileNav = () => (
    <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full max-w-sm pr-0">
        <SheetHeader className="flex-row items-center justify-between border-b px-6 py-4">
          <SheetTitle className="sr-only">Main Menu</SheetTitle>
          <Logo />
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <X className="h-6 w-6" />
              <span className="sr-only">Close Menu</span>
            </Button>
          </SheetTrigger>
        </SheetHeader>
        <div className="flex h-full flex-col">
          <nav className="flex flex-col gap-2 p-6">
            <NavContent isMobile />
          </nav>
          <div className="mt-auto flex flex-col gap-4 border-t p-6">
            <Button
              asChild
              className="w-full"
              onClick={() => setSheetOpen(false)}
            >
              <Link href="/admissions">Apply Now</Link>
            </Button>
            <Button
              asChild
              className="w-full"
              variant="outline"
              onClick={() => setSheetOpen(false)}
            >
              <Link href="/login">Student Login</Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6" />
        </Link>
        <div className="flex flex-1 items-center justify-end gap-4">
          {isClient && !isMobile && (
            <>
              <DesktopNav />
              <div className="flex items-center gap-4">
                <Button asChild variant="outline">
                  <Link href="/login">Student Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/admissions">Apply Now</Link>
                </Button>
              </div>
            </>
          )}
          {isClient && isMobile && <MobileNav />}
          {!isClient && (
            <div className="flex items-center gap-4">
              <div className="h-9 w-24 animate-pulse rounded-md bg-muted"></div>
              <div className="h-9 w-24 animate-pulse rounded-md bg-muted"></div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
