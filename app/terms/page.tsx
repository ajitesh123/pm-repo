import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using PM Interview Prep, its guides, worked answers and comparisons.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="1 December 2026" current="/terms">
      <p>
        These terms cover your use of {site.name} (this website). The site is published by {site.publisher.name} (
        &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using it you agree to these terms. If you don&rsquo;t agree, please
        don&rsquo;t use the site.
      </p>

      <h2>What the site is</h2>
      <p>
        The site offers free guides, worked answers, comparisons and tools to help you prepare for product manager interviews.
        It is for education only. It does not guarantee an interview, an offer or any result.
      </p>

      <h2>Not affiliated with any company or school</h2>
      <p>
        Google, Meta, Amazon, Microsoft, Apple, OpenAI, Anthropic and the prep tools we review are trademarks of their owners. This site is
        independent and is not endorsed by, sponsored by or affiliated with them. University and club names appear with
        permission or to describe them, and remain the property of their owners.
      </p>

      <h2>Practice on Tough Tongue AI</h2>
      <p>
        Links marked &ldquo;Practice&rdquo; open {site.publisher.name}&rsquo;s app on a separate website. Your use of that
        app is covered by its own{" "}
        <a href={`${site.publisher.url}/terms`} rel="noopener">
          terms
        </a>{" "}
        and{" "}
        <a href={`${site.publisher.url}/privacy`} rel="noopener">
          privacy policy
        </a>
        .
      </p>

      <h2>Using our content</h2>
      <p>
        You may read, print and share pages for your own preparation or for a PM or product club&rsquo;s internal use, as long as
        you credit the site and link back. Don&rsquo;t republish whole pages, sell the content, or use it to train a
        commercial product without our written permission.
      </p>

      <h2>Accuracy</h2>
      <p>
        We work to keep guides and comparisons accurate and we date the facts we check. Interview formats, prices and
        product features change, so check the latest details with each firm or vendor. See our{" "}
        <Link href="/editorial-policy">editorial policy</Link> for how we write comparisons.
      </p>

      <h2>Links to other sites</h2>
      <p>We link to other websites for your convenience. We don&rsquo;t control them and aren&rsquo;t responsible for them.</p>

      <h2>Liability</h2>
      <p>
        The site is provided &ldquo;as is&rdquo;. To the extent the law allows, we are not liable for any loss arising
        from your use of the site or reliance on its content.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href="mailto:support@toughtongueai.com">support@toughtongueai.com</a>.
      </p>
    </LegalPage>
  );
}
