import Link from "next/link";
import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import { Callout } from "./Callout";
import { Framework } from "./Framework";
import { Exhibit } from "./Exhibit";
import { CaseMath } from "./CaseMath";
import { Candidate, Compare, Interviewer, KeyTakeaways, Step, Steps, Transcript } from "./Blocks";
import { PracticeCTA } from "./PracticeCTA";
import { PromptCard } from "./PromptCard";
import { Differentiators } from "@/components/differentiators/Differentiators";
import { BarChart } from "./BarChart";
import { Waterfall } from "./Waterfall";
import { DataTable } from "./DataTable";
import { Matrix } from "./Matrix";
import { StackedTimeline } from "./StackedTimeline";

function MdxLink({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener" {...props} />;
}

function MdxTable(props: ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto rounded-xl border border-ink/10">
      <table {...props} />
    </div>
  );
}

export function getMdxComponents(campaign: string, practiceCase?: string): MDXComponents {
  return {
    a: MdxLink,
    table: MdxTable,
    Callout,
    Framework,
    Exhibit,
    CaseMath,
    Transcript,
    Interviewer,
    Candidate,
    KeyTakeaways,
    Steps,
    Step,
    Compare,
    BarChart,
    Waterfall,
    DataTable,
    Matrix,
    StackedTimeline,
    Differentiators,
    PromptCard,
    PracticeCTA: (props: Omit<ComponentProps<typeof PracticeCTA>, "campaign" | "practiceCase">) => (
      <PracticeCTA campaign={campaign} practiceCase={practiceCase} {...props} />
    ),
  };
}
