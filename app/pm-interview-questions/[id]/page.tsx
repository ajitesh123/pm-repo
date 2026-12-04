import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TYPES } from "@/components/landing/QuestionTypes";
import { PracticePrompt } from "@/components/questions/PracticePrompt";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { LEWIS_LIN, QUESTIONS, questionCompanies, questionPath, questionTags, sourceUrl } from "@/lib/question-bank";
import { absoluteUrl, practiceLink } from "@/lib/site";

export const revalidate = 3600;
export function generateStaticParams() { return QUESTIONS.slice(0, 10).map((q) => ({ id: q.id })); }
type Props = { params: Promise<{ id: string }> };
const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const question = byId.get((await params).id);
  if (!question) notFound();
  const title = `${question.q.slice(0, 100)} | PM Interview Question`;
  const description = `Practice this ${question.type.toLowerCase()} PM interview question${question.lewisLin ? " from Lewis Lin’s question bank" : ""}. Explore its source, related questions and an AI interview prompt.`;
  return { title: { absolute: title }, description, alternates: { canonical: questionPath(question) }, openGraph: { title, description, url: questionPath(question) } };
}
export default async function QuestionPage({ params }: Props) {
  const question = byId.get((await params).id);
  if (!question) notFound();
  const companies = questionCompanies(question), tags = questionTags(question);
  const type = TYPES.find((t) => t.name === question.type);
  const url = absoluteUrl(questionPath(question));
  const source = question.lewisLin ? `${LEWIS_LIN.title} (community submissions): ${sourceUrl(question.lewisLin.rows[0])}` : "PM Interview Prep";
  const prompt = [
    "Act as a product manager interview practice partner. Ask the question below, then wait for my response. Ask one follow-up at a time. Do not give me an answer before I attempt it.",
    `Question: ${question.q}`,
    `Interview type: ${question.type}`,
    ...(companies.length ? [`Reported company context: ${companies.join(", ")}. This does not represent a verified company interview.`] : []),
    `Assess: ${type?.checks ?? "Problem framing, reasoning, trade-offs and communication."}`,
    "After I finish, give specific feedback on my reasoning, evidence, trade-offs and communication. Separate assumptions from facts. Do not invent an official answer or claim to speak for Lewis Lin or an employer.",
    `Question source: ${source}`, `Question page: ${url}`,
  ].join("\n\n");
  const related = QUESTIONS.filter((q) => q.id !== question.id && q.type === question.type && (!question.lewisLin || q.lewisLin)).slice(0, 4);
  return (
    <article className="mx-auto max-w-4xl px-5 pt-10 pb-12">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "PM interview questions", path: "/pm-interview-questions" }, ...(question.lewisLin ? [{ name: "Lewis Lin", path: LEWIS_LIN.path }] : []), { name: question.q, path: questionPath(question) }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "LearningResource", "@id": url, url, name: question.q, text: question.q, learningResourceType: "Interview practice question", educationalUse: "Practice", inLanguage: "en", keywords: tags.join(", "), ...(question.lewisLin ? { isBasedOn: { "@type": "CreativeWork", name: LEWIS_LIN.title, url: sourceUrl(question.lewisLin.rows[0]) }, creditText: "Community-reported question from Lewis Lin’s PM Question Bank" } : {}) }} />
      <Link href={question.lewisLin ? LEWIS_LIN.path : "/pm-interview-questions"} className="text-sm font-semibold text-accent-deep hover:underline">← {question.lewisLin ? "Lewis Lin’s question bank" : "All PM interview questions"}</Link>
      <div className="mt-7 flex flex-wrap gap-2 text-xs font-semibold">
        {tags.map((tag) => <Link key={tag} href={`/pm-interview-questions?tag=${encodeURIComponent(tag)}`} className="rounded-full border border-ink/20 bg-card px-3 py-1.5 hover:border-ink">{tag}</Link>)}
      </div>
      <h1 className="display mt-5 text-3xl leading-tight font-semibold break-words sm:text-4xl">{question.q}</h1>
      {companies.length > 0 && <p className="mt-4 text-sm text-muted">Reported at {companies.join(", ")}</p>}
      {question.lewisLin && <section className="mt-6 rounded-2xl border border-ink/10 bg-card p-5 text-sm leading-relaxed" aria-label="Question attribution">
        <p className="font-semibold">From {LEWIS_LIN.title}</p>
        <p className="mt-1 text-ink-soft">Contributed by the PM interview community. Company and interview labels reflect submissions to the source bank.</p>
        {question.lewisLin.interviewTypes.length > 0 && <p className="mt-2 text-muted">Interview context: {question.lewisLin.interviewTypes.join(" · ")}</p>}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">{question.lewisLin.rows.map((row, i) => <a key={row} href={sourceUrl(row)} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-deep underline underline-offset-4">{question.lewisLin!.rows.length > 1 ? `Source submission ${i + 1}` : "View source question"} ↗</a>)}</div>
      </section>}
      <PracticePrompt prompt={prompt} />
      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold">
        {question.answer && <Link href={question.answer} className="underline decoration-accent decoration-2 underline-offset-4">Read the worked answer →</Link>}
        {(question.run || type) && <a href={practiceLink("question-bank", question.id, question.run ?? type?.run)} rel="noopener" className="rounded-full border-2 border-ink px-5 py-3 hover:bg-ink hover:text-paper">{question.run ? "Practice this question with AI" : `Practice a ${question.type.toLowerCase()} round`}</a>}
      </div>
      {type && <section className="mt-8"><h2 className="display text-2xl font-semibold">What to practice</h2><p className="mt-3 leading-relaxed text-ink-soft">{type.checks}</p></section>}
      <section className="mt-10"><h2 className="display text-2xl font-semibold">Related questions</h2><ul className="mt-4 space-y-3">{related.map((q) => <li key={q.id}><Link href={questionPath(q)} prefetch={false} className="text-accent-deep underline underline-offset-4">{q.q}</Link></li>)}</ul></section>
    </article>
  );
}
