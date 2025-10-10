
import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Logo } from './logo';
import { navLinks, socialLinks } from '@/lib/data';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  const resourceLinks = [
    { name: 'Blog', href: '/resources/blog' },
    { name: 'Prospectus', href: '/resources/prospectus' },
    { name: 'FAQ', href: '/resources/faq' },
  ];
  
  const legalLinks = [
      { name: 'Privacy Policy', href: '/legal/privacy' },
      { name: 'Terms of Service', href: '/legal/terms' },
  ]

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Transforming future professionals.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href={socialLinks.facebook} className="text-muted-foreground hover:text-primary" aria-label="Facebook"><Facebook className="h-6 w-6" /></a>
              <a href={socialLinks.twitter} className="text-muted-foreground hover:text-primary" aria-label="Twitter"><Twitter className="h-6 w-6" /></a>
              <a href={socialLinks.linkedin} className="text-muted-foreground hover:text-primary" aria-label="LinkedIn"><Linkedin className="h-6 w-6" /></a>
              <a href={socialLinks.instagram} className="text-muted-foreground hover:text-primary" aria-label="Instagram"><Instagram className="h-6 w-6" /></a>
            </div>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-sm font-semibold tracking-wider">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.filter(l => l.name !== 'Home').map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-sm font-semibold tracking-wider">Resources</h3>
            <ul className="mt-4 space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
               <li className="pt-2"><h3 className="font-headline text-sm font-semibold tracking-wider">Legal</h3></li>
               {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5">
             <h3 className="font-headline text-sm font-semibold tracking-wider">
              Subscribe to our Newsletter
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">Get the latest news, event updates, and application tips.</p>
            <form className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Input placeholder="Enter your email" type="email" className="flex-grow" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} AIMS Qualifications. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
