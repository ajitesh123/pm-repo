import Link from "next/link";
import { questionCompanies, questionPath, questionTags, type BankQuestion } from "@/lib/question-bank";
import { practiceLink } from "@/lib/site";

export function QuestionList({ questions }: { questions: BankQuestion[] }) {
  return (
    <ul className="mt-3 divide-y divide-ink/10 rounded-3xl border-2 border-ink/10 bg-card">
      {questions.map((item) => (
        <li key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h2 className="text-lg leading-snug font-semibold break-words text-ink">
              <Link href={questionPath(item)} prefetch={false} className="hover:underline decoration-accent underline-offset-4">{item.q}</Link>
            </h2>
            <p className="mt-1 text-sm text-muted">
              {[item.type, questionCompanies(item).join(", "), item.reports && item.reports > 1 ? `${item.reports} source submissions` : ""].filter(Boolean).join(" · ")}
            </p>
            {questionTags(item).filter((tag) => tag !== item.type).length > 0 && (
              <p className="mt-2 text-xs text-ink-soft">{questionTags(item).filter((tag) => tag !== item.type).join(" · ")}</p>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3 text-sm font-semibold sm:max-w-40 sm:justify-end">
            {item.answer && <Link href={item.answer} className="underline decoration-accent decoration-2 underline-offset-4">See answer</Link>}
            <Link href={questionPath(item)} prefetch={false} className="rounded-full border-2 border-ink px-4 py-2 transition hover:bg-ink hover:text-paper" aria-label={`Open question: ${item.q}`}>Open question</Link>
            {item.run && <a href={practiceLink("question-bank", undefined, item.run)} rel="noopener" className="text-accent-deep underline underline-offset-4">Practice with AI</a>}
          </div>
        </li>
      ))}
    </ul>
  );
}
