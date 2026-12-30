"use client";

import { generateId } from "@/lib/utils";
import { AlignLeft } from "lucide-react";
import { useEffect, useState } from "react";

export function TableOfContents({ content }: { content: string }) {
  const [headings, setHeadings] = useState<{ text: string; id: string; level: number }[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    // Extract Markdown headers (##, ###, and ####)
    const headerRegex = /^(#{2,4})\s+(.+)$/gm;
    const extractedHeadings = [];
    let match;

    while ((match = headerRegex.exec(content)) !== null) {
      const level = match[1].length;
      const text = match[2].trim();
      extractedHeadings.push({
        text,
        id: generateId(text),
        level
      });
    }

    setHeadings(extractedHeadings);
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-112px 0px -80% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;
  const minLevel = Math.min(...headings.map((h) => h.level));

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 flex items-center gap-2 font-medium">
        <AlignLeft size={14} /> On this page
      </p>
      {headings.map((heading, i) => (
        <a
          key={i}
          href={`#${heading.id}`}
          style={{ paddingLeft: `${(heading.level - minLevel) * 12}px` }}
          className={`block py-1.5 leading-5 transition-colors ${
            activeId === heading.id ? "font-medium text-accent" : "text-muted hover:text-foreground"
          }`}
        >
          {heading.text}
        </a>
      ))}
    </nav>
  );
}
