
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | AIMS Qualifications',
    description: 'Read the terms and conditions for using the AIMS Qualifications website and services.',
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Terms of Service
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the AIMS Qualifications website ("Service"), you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.
          </p>
          <h2>2. Use of the Service</h2>
          <p>
            You agree to use the Service only for lawful purposes. You are responsible for all of your activity in connection with the Service.
          </p>
          <h2>3. Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of AIMS Qualifications and its licensors.
          </p>
          <h2>4. Links To Other Web Sites</h2>
          <p>
            Our Service may contain links to third-party web sites or services that are not owned or controlled by AIMS Qualifications. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party web sites or services.
          </p>
          <h2>5. Termination</h2>
          <p>
            We may terminate or suspend your access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </p>
        </article>
      </div>
    </div>
  );
}
