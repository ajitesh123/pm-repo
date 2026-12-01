import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What PM Interview Prep collects when you visit, why, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="1 December 2026" current="/privacy">
      <p>
        This policy explains what {site.name} collects when you visit and how it is used. The site is published by{" "}
        {site.publisher.name}.
      </p>

      <h2>What we collect</h2>
      <p>
        The site has no accounts and no forms. We use Vercel Web Analytics to count page views, referrers, countries and
        device types. It does not use cookies and does not identify you personally. Our hosting provider also keeps
        standard server logs, such as IP addresses, for security and for a short time.
      </p>

      <h2>Practice links</h2>
      <p>
        Practice links add tags (UTM parameters) that tell {site.publisher.name} which page you came from. They do not
        include anything about you. Once you open the practice app, {site.publisher.name}&rsquo;s own{" "}
        <a href={`${site.publisher.url}/privacy`} rel="noopener">
          privacy policy
        </a>{" "}
        applies.
      </p>

      <h2>Email</h2>
      <p>If you email us, we use your message only to reply, and keep it as long as we need to.</p>

      <h2>Sharing</h2>
      <p>We don&rsquo;t sell personal data. We share data only with providers that run the site, such as our host.</p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you can ask to see, correct or delete personal data we hold about you. Email{" "}
        <a href="mailto:support@toughtongueai.com">support@toughtongueai.com</a> and we&rsquo;ll reply within 30 days.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy. The date at the top shows the latest version.</p>
    </LegalPage>
  );
}
