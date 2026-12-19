"use client";

import { IKImage } from "@/components/common/ik-image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostWithCategory } from "@/lib/data/posts";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate, formatIsoDate } from "@/lib/utils";

type Props = { post: PostWithCategory; onOpen: () => void; featured?: boolean };

export function PostCard({ post, onOpen, featured = false }: Props) {
  const [imgError, setImgError] = useState(false);
  const detailHref = `/blog/${post.slug}`;

  /** JS overlay handles the click (instant reader); href keeps SEO + no-JS working. */
  const interceptOpen = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // let new-tab work
    e.preventDefault();
    onOpen();
  };

  return (
    <article className={cn("group relative flex flex-col transition-transform duration-300 ease-[var(--ease-standard)] hover:-translate-y-1", featured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10")}>
      <Link
        href={detailHref}
        onClick={interceptOpen}
        data-cursor="project"
        aria-label={`Read article: ${post.title}`}
        className={cn("relative block overflow-hidden rounded-2xl border border-border bg-secondary/45 transition-all duration-300 ease-[var(--ease-standard)] group-hover:border-foreground/20 group-hover:shadow-[0_8px_30px_-12px_hsl(var(--accent)/0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", featured ? "aspect-[16/10] lg:col-span-7" : "aspect-[16/10]")}
      >
        {post.coverImage && !imgError ? (
          <IKImage src={post.coverImage} alt="" fill sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 ease-[var(--ease-standard)] group-hover:scale-[1.03]" onError={() => setImgError(true)} />
        ) : (
          <div className="flex size-full items-center justify-center bg-gradient-to-br from-secondary to-background">
            <span className="font-display text-6xl font-semibold text-foreground/10">{post.category.name.slice(0, 1)}</span>
          </div>
        )}
        <span className="absolute left-4 top-4">
          <Badge className="bg-background/80 backdrop-blur">{post.category.name}</Badge>
        </span>
        <span className="absolute bottom-4 right-4 flex size-10 translate-y-2 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
          <ArrowUpRight className="size-4" />
        </span>
      </Link>

      <div className={cn("mt-5 flex flex-col gap-3", featured && "lg:col-span-5 lg:mt-0")}>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={formatIsoDate(post.publishedAt)}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" aria-hidden />
            {post.readingTime} min read
          </span>
          {featured && <Badge variant="accent">Featured</Badge>}
        </div>
        <h3 className={cn("font-display font-semibold tracking-tight", featured ? "text-2xl md:text-3xl lg:text-4xl" : "text-xl")}>
          <Link href={detailHref} onClick={interceptOpen} className="link-underline text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
            {post.title}
          </Link>
        </h3>
        <p className={cn("leading-relaxed text-muted-foreground", featured ? "text-base md:text-lg" : "text-sm")}>{post.excerpt}</p>
        {featured && (
          <Link href={detailHref} onClick={interceptOpen} className="mt-2 inline-flex items-center gap-1.5 self-start text-sm font-medium transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
            Read article
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}
