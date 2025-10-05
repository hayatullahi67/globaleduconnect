import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Logo } from './logo';
import { navLinks, programs, socialLinks } from '@/lib/data';

export function Footer() {
  const programLevels = [...new Set(programs.map((p) => p.level))];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Advancing careers with affordable global education.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold tracking-wider">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold tracking-wider">
              Programs
            </h3>
            <ul className="mt-4 space-y-2">
              {programLevels.map((level) => (
                <li key={level}>
                  <Link
                    href={`/programs?level=${level}`}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {level}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-sm font-semibold tracking-wider">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>123 Education Lane,</li>
              <li>Knowledge City, 10101</li>
              <li className="pt-2">
                <a href="tel:+1234567890" className="hover:text-primary">
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <a href="mailto:info@globaledu.com" className="hover:text-primary">
                  info@globaledu.com
                </a>
              </li>
            </ul>
          </div>
           <div className="col-span-2 md:col-span-1">
            <h3 className="font-headline text-sm font-semibold tracking-wider">
              Follow Us
            </h3>
            <div className="mt-4 flex space-x-4">
              <a
                href={socialLinks.facebook}
                className="text-muted-foreground hover:text-primary"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href={socialLinks.twitter}
                className="text-muted-foreground hover:text-primary"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href={socialLinks.linkedin}
                className="text-muted-foreground hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href={socialLinks.instagram}
                className="text-muted-foreground hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} GlobalEduConnect. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
