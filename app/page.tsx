import Link from "next/link";
import { HELP_CONTENT, FAQS } from "@/data/content";
import * as Icons from "lucide-react";
import { Card } from "@/components/ui/card";
import { FaqSection } from "@/components/faq-section";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Strip links
        .replace(/(\*\*|__)(.*?)\1/g, "$2")      // Strip bold
        .replace(/(\*|_)(.*?)\1/g, "$2")         // Strip italic
        .replace(/`([^`]+)`/g, "$1")              // Strip code
        .trim(),
    },
  })),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "forg Help Center",
  url: "https://help.forg.to",
  description:
    "Tutorials, guides, and support for forg.to — the community for indie hackers and builders who build in public.",
  publisher: {
    "@type": "Organization",
    name: "Forg",
    logo: {
      "@type": "ImageObject",
      url: "https://help.forg.to/logo.png"
    }
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://help.forg.to/?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <div className="max-w-[880px] py-10 lg:pl-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">How can we help?</h1>
        <p className="mt-3 text-lg text-muted">Everything you need to know about using Forg.</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {HELP_CONTENT.map((category) => {
            const IconComponent = (Icons as any)[category.icon];
            const count = category.articles.length;
            return (
              <Link
                key={category.slug}
                href={`/${category.slug}/${category.articles[0].slug}`}
                className="rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Card spotlight className="flex-row items-center rounded-[20px] border border-line p-5">
                  {IconComponent && <IconComponent size={20} strokeWidth={1.75} className="shrink-0 text-accent" />}
                  <span className="font-medium">{category.title}</span>
                  <span className="ml-auto text-sm text-[#73726c]">
                    {count} {count === 1 ? "article" : "articles"}
                  </span>
                </Card>
              </Link>
            );
          })}
        </div>

        <FaqSection />
      </div>
    </>
  );
}
