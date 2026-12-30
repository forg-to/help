"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { HELP_CONTENT } from "@/data/content";
import { cn } from "@/lib/utils";
import { NavItem } from "@/components/ui/nav-item";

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
                  <NavItem
                    href={href}
                    onNavigate={onItemClick}
                    active={isActive}
                    tone={isActive ? "brand" : "default"}
                    className="text-sm"
                  >
                    {article.title}
                  </NavItem>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
