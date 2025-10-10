
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | AIMS Qualifications',
    description: 'Learn about how AIMS Qualifications handles your data and respects your privacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background">
      <div className="relative h-64 w-full bg-primary">
        <div className="container relative z-10 flex h-full max-w-7xl items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            Privacy Policy
          </h1>
        </div>
      </div>
      <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <h2>1. Introduction</h2>
          <p>
            This Privacy Policy explains how AIMS Qualifications ("we", "us", or "our") collects, uses, and discloses your personal information when you use our website and services.
          </p>
          <h2>2. Information We Collect</h2>
          <p>
            We may collect personal information that you provide to us, such as your name, email address, and academic background when you apply for a program or subscribe to our newsletter. We also collect information automatically as you navigate the site, such as your IP address and browsing behavior.
          </p>
          <h2>3. How We Use Your Information</h2>
          <p>
            Your information is used to process your applications, provide you with requested services, communicate with you, and improve our website and offerings. We are committed to not sharing your personal data with third parties for marketing purposes without your consent.
          </p>
          <h2>4. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. You can also object to the processing of your data. To exercise these rights, please contact us at <a href="mailto:privacy@aims.com">privacy@aims.com</a>.
          </p>
          <h2>5. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.
          </p>
        </article>
      </div>
    </div>
  );
}
