"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Logo } from "@/components/ui/Logo";
import { HELP_CONTENT } from "@/data/content";
import { cn } from "@/lib/utils";

const ARTICLES = HELP_CONTENT.flatMap((c) =>
  c.articles.map((a) => ({ ...a, href: `/${c.slug}/${a.slug}`, category: c.title }))
);

const articleHref = (slug: string) => ARTICLES.find((a) => a.href.startsWith(`/${slug}/`))!.href;

const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
};

export function SearchHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();
  const results = query.length > 2
    ? ARTICLES.filter((a) => a.title.toLowerCase().includes(query) || a.content.toLowerCase().includes(query))
    : [];

  const openSearch = () => {
    menuRef.current?.close();
    if (!searchRef.current?.open) searchRef.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isLegal = pathname.startsWith("/legal/");
  const tabs = [
    { label: "Guides", href: articleHref("getting-started"), active: !isLegal },
    { label: "Legal", href: articleHref("legal"), active: isLegal },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1424px] px-6">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4 lg:px-3">
          <div className="flex items-center gap-2 lg:flex-1">
            <button
              onClick={() => menuRef.current?.showModal()}
              aria-label="Open menu"
              className="-ml-2 p-2 text-muted hover:text-foreground lg:hidden"
            >
              <Menu size={20} />
            </button>
            <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Forg Help home">
              <Logo size="lg" />
              <span className="border-l border-[#dedcd3] pl-2.5 font-serif text-2xl italic leading-6">Help</span>
            </Link>
          </div>

          <button
            onClick={openSearch}
            aria-label="Search articles"
            className="ml-auto flex items-center gap-3 rounded-xl p-2 text-sm text-[#73726c] transition-colors hover:border-[#dedcd3] md:ml-0 md:w-full md:max-w-md md:border md:border-line md:px-4 md:py-2.5"
          >
            <Search size={16} className="shrink-0" />
            <span className="hidden md:inline">Search...</span>
            <kbd className="ml-auto hidden font-sans text-xs font-medium md:inline">Ctrl K</kbd>
          </button>

          <div className="flex items-center justify-end gap-6 text-sm font-medium lg:flex-1">
            <a href="mailto:team@forg.to" className="hidden text-muted hover:text-foreground sm:block">Support</a>
            <a
              href="https://forg.to"
              className="flex items-center gap-1 whitespace-nowrap rounded-xl bg-accent px-3 py-2 text-white sm:px-3.5 transition-opacity hover:opacity-90"
            >
              Open Forg <ChevronRight size={14} className="hidden sm:block" />
            </a>
          </div>
        </div>

        <nav aria-label="Sections" className="flex h-12 gap-6 text-sm lg:px-3">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                "-mb-px flex items-center border-b-2 font-medium transition-colors",
                tab.active ? "border-accent" : "border-transparent text-muted hover:text-foreground"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>

      <dialog
        ref={searchRef}
        aria-label="Search articles"
        onClick={closeOnBackdrop}
        onClose={() => setSearchQuery("")}
        className="mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl bg-white text-foreground shadow-2xl backdrop:bg-black/40"
      >
        <form
          className="flex items-center gap-3 px-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!results[0]) return;
            router.push(results[0].href);
            searchRef.current?.close();
          }}
        >
          <Search size={16} className="shrink-0 text-[#73726c]" />
          <input
            autoFocus
            type="text"
            aria-label="Search articles"
            placeholder="Search..."
            className="w-full bg-transparent py-4 text-base outline-none placeholder:text-[#73726c]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        {query.length > 2 && (
          <div className="max-h-[50vh] overflow-y-auto border-t border-line p-2">
            {results.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                onClick={() => searchRef.current?.close()}
                className="block rounded-xl px-3 py-2.5 hover:bg-secondary focus-visible:bg-secondary"
              >
                <span className="block text-sm font-medium">{article.title}</span>
                <span className="block text-xs text-[#73726c]">{article.category}</span>
              </Link>
            ))}
            {results.length === 0 && <p className="p-4 text-center text-sm text-muted">No articles found</p>}
          </div>
        )}
      </dialog>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClick={closeOnBackdrop}
        className="m-0 h-dvh max-h-none w-72 bg-white text-foreground backdrop:bg-black/40 lg:hidden"
      >
        <div className="min-h-full px-3 py-4">
          <button
            onClick={() => menuRef.current?.close()}
            aria-label="Close menu"
            className="mb-2 ml-auto block p-2 text-muted hover:text-foreground"
          >
            <X size={20} />
          </button>
          <Sidebar onItemClick={() => menuRef.current?.close()} />
        </div>
      </dialog>
    </header>
  );
}
