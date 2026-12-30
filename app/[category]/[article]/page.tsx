import { HELP_CONTENT } from "@/data/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { TableOfContents } from "@/components/toc";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReactNode } from "react";
import { ImageLightbox } from "@/components/image-lightbox";
import { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkUnwrapImages from "remark-unwrap-images";
import { generateId } from "@/lib/utils";

const BASE_URL = "https://help.forg.to";

export async function generateMetadata({
  params,
}: {
  params: { category: string; article: string };
}): Promise<Metadata> {
  const category = HELP_CONTENT.find((c) => c.slug === params.category);
  const article = category?.articles.find((a) => a.slug === params.article);

  if (!category || !article) {
    return { title: "Not Found" };
  }

  const url = `${BASE_URL}/${params.category}/${params.article}`;
  const plainText = article.content.replace(/[#*[\]!`]/g, "").replace(/\([^)]+\)/g, "").trim();
  const description = article.subtitle || plainText.slice(0, 155).trim() + "…";

  return {
    title: article.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description,
      siteName: "forg Help Center",
      publishedTime: article.lastUpdated ? new Date(article.lastUpdated).toISOString() : undefined,
      modifiedTime: article.lastUpdated ? new Date(article.lastUpdated).toISOString() : undefined,
      images: [{ url: "/forg-og-banner.png", width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: ["/forg-og-banner.png"],
    },
  };
}

export async function generateStaticParams() {
  const params = HELP_CONTENT.flatMap((category) =>
    category.articles.map((article) => ({
      category: category.slug,
      article: article.slug,
    }))
  );
  return params;
}

export default function ArticlePage({ params }: { params: { category: string; article: string } }) {
  const category = HELP_CONTENT.find((c) => c.slug === params.category);
  const article = category?.articles.find((a) => a.slug === params.article);

  if (!category || !article) {
    notFound();
  }

  const renderContent = (content: string) => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkUnwrapImages]}
        components={{
          h1: ({ node, ...props }) => <h1 className="text-2xl font-semibold mt-12 mb-4 tracking-tight" id={generateId(props.children?.toString() || "")} {...props} />,
          h2: ({ node, ...props }) => <h2 className="text-2xl font-semibold mt-12 mb-4 tracking-tight" id={generateId(props.children?.toString() || "")} {...props} />,
          h3: ({ node, ...props }) => <h3 className="text-lg font-semibold mt-10 mb-3 tracking-tight" id={generateId(props.children?.toString() || "")} {...props} />,
          h4: ({ node, ...props }) => <h4 className="text-base font-semibold mt-6 mb-2" id={generateId(props.children?.toString() || "")} {...props} />,
          p: ({ node, ...props }) => {
            const childrenContent = props.children?.toString() || "";
            if (childrenContent.startsWith("Image:") || childrenContent.startsWith("**Image:")) {
              const desc = childrenContent.replace(/^\*?\*?Image:\s*/, "").replace(/\*?\*?$/, "").trim();
              return (
                <div className="my-8 rounded-xl border-2 border-dashed border-[#e8e6dc] bg-[#faf9f5] p-10 flex flex-col items-center gap-4 text-center">
                  <div className="w-14 h-14 bg-[#f0eee6] rounded-xl flex items-center justify-center">
                    <svg className="w-7 h-7 text-[#87867f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth="1.5" />
                      <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="1.5" />
                      <polyline points="21 15 16 10 5 21" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <p className="text-[13px] text-[#87867f] italic font-medium max-w-sm">{desc}</p>
                </div>
              );
            }
            return <p className="mb-5 leading-7 text-muted" {...props} />;
          },
          a: ({ node, ...props }) => {
            const href = props.href || "";
            if (href.startsWith("http")) {
              return <a target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 hover:decoration-accent" {...props} />;
            }
            return <Link href={href} className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 hover:decoration-accent" {...props} />;
          },
          img: ({ node, ...props }) => (
            <ImageLightbox src={props.src || ""} alt={props.alt || ""} />
          ),
          ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-5 text-muted space-y-2 marker:text-[#b0aea5]" {...props} />,
          ol: ({ node, ...props }) => <ol className="list-decimal pl-5 mb-5 text-muted space-y-2 marker:text-[#b0aea5]" {...props} />,
          li: ({ node, ...props }) => <li className="pl-1 leading-7" {...props} />,
          table: ({ node, ...props }) => (
            <div className="mb-8 w-full overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-sm text-muted [&_tr:last-child>td]:border-b-0" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => <th className="border-b border-line bg-secondary px-5 py-3 text-left font-medium text-foreground" {...props} />,
          td: ({ node, ...props }) => <td className="border-b border-line px-5 py-3" {...props} />,
          strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
          code: ({ node, ...props }) => <code className="rounded-md border border-line bg-secondary px-1.5 py-0.5 font-mono text-[13px] text-foreground" {...props} />,
          pre: ({ node, ...props }) => <pre className="mb-6 overflow-x-auto rounded-2xl border border-line bg-secondary p-5 [&>code]:border-0 [&>code]:p-0" {...props} />,
          blockquote: ({ node, ...props }) => <blockquote className="my-6 border-l-2 border-line pl-4 text-muted" {...props} />
        }}
      >
        {content}
      </ReactMarkdown>
    );
  };

  const allArticles = HELP_CONTENT.flatMap(cat =>
    cat.articles.map(art => ({ ...art, categorySlug: cat.slug }))
  );
  const currentIndex = allArticles.findIndex(a => a.slug === params.article && a.categorySlug === params.category);
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;

  const articleUrl = `${BASE_URL}/${params.category}/${params.article}`;
  const plainText = article.content.replace(/[#*[\]!`]/g, "").replace(/\([^)]+\)/g, "").trim();
  const description = article.subtitle || plainText.slice(0, 155).trim() + "…";
  const publishedTime = article.lastUpdated ? new Date(article.lastUpdated).toISOString() : new Date().toISOString();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description,
    url: articleUrl,
    datePublished: publishedTime,
    dateModified: publishedTime,
    author: {
      "@type": "Organization",
      name: "Forg",
      url: "https://forg.to",
    },
    publisher: {
      "@type": "Organization",
      name: "Forg",
      url: "https://forg.to",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.png`,
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: "forg Help Center",
      url: BASE_URL,
    },
    mentions: [
      { "@type": "Thing", name: "Technology" },
      { "@type": "Thing", name: "Startups" },
      { "@type": "Thing", name: "Social Network" },
      { "@type": "Organization", name: "Forg", url: "https://forg.to" }
    ],
    keywords: "tech community, startups, product discovery, makers, social network for tech"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Forg Help",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.title,
        item: `${BASE_URL}/${category.slug}/${category.articles[0].slug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="flex justify-between gap-16 py-10 lg:pl-16">
        <article className="mx-auto w-full min-w-0 max-w-[720px]">
          <p className="mb-2 text-sm font-semibold text-accent">{category.title}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{article.title}</h1>
          {article.subtitle && (
            <p className="mt-3 text-lg leading-7 text-muted">{article.subtitle}</p>
          )}

          <div className="mt-10 text-base">{renderContent(article.content)}</div>

          <p className="mt-16 text-sm text-[#73726c]">Last updated {article.lastUpdated || "Oct 1, 2024"}</p>

          <nav aria-label="More articles" className="mt-6 flex justify-between gap-6 border-t border-line py-8 text-sm font-medium">
            {prevArticle ? (
              <Link href={`/${prevArticle.categorySlug}/${prevArticle.slug}`} className="flex items-center gap-2 hover:text-accent">
                <ChevronLeft size={16} className="shrink-0" /> {prevArticle.title}
              </Link>
            ) : <span />}
            {nextArticle && (
              <Link href={`/${nextArticle.categorySlug}/${nextArticle.slug}`} className="flex items-center gap-2 text-right hover:text-accent">
                {nextArticle.title} <ChevronRight size={16} className="shrink-0" />
              </Link>
            )}
          </nav>
        </article>

        <aside className="scrollbar-quiet sticky top-28 -mt-10 hidden max-h-[calc(100vh-7rem)] w-56 shrink-0 self-start overflow-y-auto py-10 xl:block">
          <TableOfContents content={article.content} />
        </aside>
      </div>
    </>
  );
}
