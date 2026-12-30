"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Dialog } from "@/components/ui/dialog";
import { IconTile } from "@/components/ui/icon-tile";
import { NavItem } from "@/components/ui/nav-item";
import { SearchField } from "@/components/ui/search-field";
import { Logo } from "@/components/ui/Logo";
import { HELP_CONTENT } from "@/data/content";
import { cn } from "@/lib/utils";

const ARTICLES = HELP_CONTENT.flatMap((c) =>
  c.articles.map((a) => ({ ...a, href: `/${c.slug}/${a.slug}`, category: c.title }))
);

const articleHref = (slug: string) => ARTICLES.find((a) => a.href.startsWith(`/${slug}/`))!.href;

export function SearchHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDialogElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();
  const inTitle = (a: (typeof ARTICLES)[number]) => a.title.toLowerCase().includes(query);
  const results = query.length > 2
    ? ARTICLES.filter((a) => inTitle(a) || a.content.toLowerCase().includes(query))
        .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)))
    : [];

  const changeSearchOpen = (open: boolean) => {
    menuRef.current?.close();
    setSearchQuery("");
    setSearchOpen(open);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        changeSearchOpen(true);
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
            <IconTile label="Open menu" tone="plain" onClick={() => menuRef.current?.showModal()} className="-ml-2 lg:hidden">
              <Menu />
            </IconTile>
            <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Forg Help home">
              <Logo size="lg" />
              <span className="border-l border-[#dedcd3] pl-2.5 font-serif text-2xl italic leading-6">Help</span>
            </Link>
          </div>

          <Dialog
            open={searchOpen}
            onOpenChange={changeSearchOpen}
            title="Search"
            className="max-w-xl"
            trigger={
              <button
                type="button"
                aria-label="Search articles"
                className="ml-auto flex h-10 cursor-pointer items-center gap-2 rounded-[14px] px-2 text-sm text-foreground/60 outline-hidden transition-colors [corner-shape:squircle] hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand md:ml-0 md:w-full md:max-w-md md:bg-foreground/[0.05] md:px-3 md:ring-1 md:ring-inset md:ring-foreground/[0.05]"
              >
                <Search className="size-4 shrink-0" />
                <span className="hidden md:inline">Search articles</span>
                <kbd className="ml-auto hidden rounded-md bg-white px-1.5 py-0.5 font-sans text-[11px] font-semibold ring-1 ring-inset ring-foreground/10 md:inline">
                  Ctrl K
                </kbd>
              </button>
            }
          >
            <SearchField
              placeholder="Search articles"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onSearch={() => {
                if (!results[0]) return;
                router.push(results[0].href);
                changeSearchOpen(false);
              }}
              className="h-11 [&_input]:text-base"
            />
            {query.length > 2 && (
              <div className="-mx-3 max-h-[50vh] overflow-y-auto px-3">
                {results.map((article) => (
                  <NavItem
                    key={article.href}
                    href={article.href}
                    onNavigate={() => changeSearchOpen(false)}
                    trailing={article.category}
                    className="h-10 text-sm"
                  >
                    {article.title}
                  </NavItem>
                ))}
                {results.length === 0 && <p className="p-4 text-center text-sm text-muted">No articles found</p>}
              </div>
            )}
          </Dialog>

          <div className="flex items-center justify-end gap-6 text-sm font-medium lg:flex-1">
            <a href="mailto:team@forg.to" className="hidden text-muted hover:text-foreground sm:block">Support</a>
            <a
              href="https://forg.to"
              className="flex items-center gap-1 whitespace-nowrap rounded-[14px] bg-accent px-3 py-2 text-white transition-opacity [corner-shape:squircle] hover:opacity-90 sm:px-3.5"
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
        ref={menuRef}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-0 h-dvh max-h-none w-72 bg-white text-foreground backdrop:bg-black/40 lg:hidden"
      >
        <div className="min-h-full px-3 py-4">
          <IconTile label="Close menu" tone="plain" onClick={() => menuRef.current?.close()} className="mb-2 ml-auto grid">
            <X />
          </IconTile>
          <Sidebar onItemClick={() => menuRef.current?.close()} />
        </div>
      </dialog>
    </header>
  );
}
