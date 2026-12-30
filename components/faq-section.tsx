import { FAQS } from "@/data/content";
import { ChevronRight } from "lucide-react";
import ReactMarkdown from "react-markdown";

export function FaqSection() {
  return (
    <section className="mb-16 mt-16">
      <h2 className="mb-5 text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {FAQS.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-medium hover:bg-secondary [&::-webkit-details-marker]:hidden">
              <ChevronRight size={16} className="shrink-0 text-[#73726c] transition-transform group-open:rotate-90" />
              {faq.question}
            </summary>
            <div className="pb-5 pl-12 pr-5 leading-7 text-muted [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-accent/50 [&_a]:underline-offset-4">
              <ReactMarkdown>{faq.answer}</ReactMarkdown>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
