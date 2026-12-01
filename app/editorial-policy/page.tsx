import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { RUBRIC } from "@/lib/comparisons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "How PM Interview Prep writes guides and comparisons, and how we handle our own product.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <LegalPage title="Editorial policy" updated="1 December 2026" current="/editorial-policy">
      <p>
        {site.name} is published by {site.publisher.name}. We sell an AI PM interviewer, and we also write about the
        tools that compete with it. Here is how we keep that honest.
      </p>

      <h2>One rubric for every tool</h2>
      <p>Every comparison scores tools, our own included, on the same five questions:</p>
      <ol>
        {RUBRIC.map((r) => (
          <li key={r.key}>
            <strong>{r.label}.</strong> {r.body}
          </li>
        ))}
      </ol>

      <h2>We say when we checked</h2>
      <p>
        Each comparison shows the date we last checked vendor details. We don&rsquo;t quote prices we haven&rsquo;t
        dated; we link to the vendor&rsquo;s pricing page instead.
      </p>

      <h2>We label our product</h2>
      <p>
        Wherever {site.publisher.name} appears in a comparison, it is marked as our product. Practice links carry tracking
        tags so we can see which pages help readers, and we don&rsquo;t take payment from other vendors for placement.
      </p>

      <h2>Corrections</h2>
      <p>
        If a fact is wrong, email <a href="mailto:support@toughtongueai.com">support@toughtongueai.com</a>. We fix
        errors quickly and update the date on the page. Vendors can ask for a correction the same way.
      </p>

      <h2>Guides and worked answers</h2>
      <p>
        Worked answers use illustrative data, labelled as such on every chart. Company guides describe publicly available
        information about each firm&rsquo;s process; firms change formats, so check with recruiters for your office. See
        all <Link href="/compare">comparisons</Link>.
      </p>
    </LegalPage>
  );
}
