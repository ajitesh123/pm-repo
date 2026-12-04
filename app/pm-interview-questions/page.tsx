import type { Metadata } from "next";
import { QuestionBank } from "@/components/questions/QuestionBank";
import { PAGE_SIZE } from "@/components/questions/page-size";
import { TYPES } from "@/components/landing/QuestionTypes";
import { PageHeader } from "@/components/site/PageHeader";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { QUESTIONS, countBy } from "@/lib/question-bank";

const path = "/pm-interview-questions";
const title = "PM Interview Questions: Searchable Question Bank";
const description =
  "Search product manager interview questions by type and company: product sense, metrics, root cause, strategy, estimation and behavioral. Practice any one with AI.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function QuestionBankPage() {
  const counts = new Map(countBy("type").map((t) => [t.name, t.count]));
  const types = [...TYPES.map((t) => t.name), "Other"]
    .map((name) => ({ name, count: counts.get(name) ?? 0 }))
    .filter((t) => t.count > 0);

  return (
    <div className="mx-auto max-w-4xl px-5 pt-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "PM interview questions", path },
        ])}
      />
      <PageHeader eyebrow="Question bank" title="PM interview questions">
        <p>Find a question by type or company, then practice it out loud with an AI interviewer.</p>
      </PageHeader>
      <QuestionBank
        initial={QUESTIONS.slice(0, PAGE_SIZE)}
        total={QUESTIONS.length}
        types={types}
        companies={countBy("company").sort((a, b) => a.name.localeCompare(b.name))}
        rounds={Object.fromEntries(TYPES.map((t) => [t.name, t.run]))}
      />
    </div>
  );
}
