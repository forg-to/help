"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HELP_CONTENT } from "@/data/content";
import { cn } from "@/lib/utils";

export function Sidebar({ className, onItemClick }: { className?: string; onItemClick?: () => void }) {
  const pathname = usePathname();
  const isLegal = pathname.startsWith("/legal/");

  return (
    <nav aria-label="Articles" className={cn("space-y-8 text-sm", className)}>
      {HELP_CONTENT.filter((category) => (category.slug === "legal") === isLegal).map((category) => (
        <div key={category.slug}>
          <h3 className="mb-2 px-3 font-semibold">{category.title}</h3>
          <ul className="space-y-0.5">
            {category.articles.map((article) => {
              const href = `/${category.slug}/${article.slug}`;
              const isActive = pathname === href;
              return (
                <li key={article.slug}>
                  <Link
                    href={href}
                    onClick={onItemClick}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-3 py-2 transition-colors",
                      isActive ? "bg-accent/10 font-medium text-accent" : "text-muted hover:text-foreground"
                    )}
                  >
                    {article.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
