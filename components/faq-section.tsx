"use client";

import { FAQS } from "@/data/content";
import { Disclosure } from "@/components/ui/disclosure";
import ReactMarkdown from "react-markdown";

export function FaqSection() {
  return (
    <section className="mb-16 mt-16">
      <h2 className="mb-5 text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
      <div className="divide-y divide-line rounded-[20px] border border-line">
        {FAQS.map((faq) => (
          <Disclosure
            key={faq.question}
            title={faq.question}
            defaultOpen={false}
            className="p-2 [&_button>span]:whitespace-normal [&_button]:h-auto [&_button]:py-2.5 [&_button]:text-base [&_button]:text-foreground"
          >
            <div className="pb-3 pl-[38px] pr-3 leading-7 text-muted [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-accent/50 [&_a]:underline-offset-4">
              <ReactMarkdown>{faq.answer}</ReactMarkdown>
            </div>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}
