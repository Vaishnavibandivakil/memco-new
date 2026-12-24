"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BLOG_STORIES, formatBlogDate } from "@/lib/blog";

export function BlogPreview() {
  const section = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; }, { threshold: 0.2 });
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (!visible.current || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setActive((current) => (current + 1) % BLOG_STORIES.length);
    }, 5500);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, []);

  return (
    <section id="blog" ref={section} className="blog-preview" data-tone="light" aria-labelledby="blog-preview-title">
      <div className="blog-preview-inner">
        <div className="blog-preview-layout">
          <div className="blog-preview-cards" aria-label="Blog photographs">
            {BLOG_STORIES.map((story, index) => (
              <article className="blog-preview-card" data-active={active === index} aria-hidden={active !== index} key={story.slug}>
                <Link href={`/blog/${story.slug}`} tabIndex={active === index ? 0 : -1} aria-label={`Read ${story.title}`}>
                  <div className="blog-preview-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={story.image} alt={story.alt} loading="lazy" />
                  </div>
                </Link>
              </article>
            ))}
            <div className="blog-preview-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / BLOG_STORIES.length) * 100}%` }} /></div>
          </div>
          <div className="blog-preview-heading">
            <h2 id="blog-preview-title" className="caps-serif">Blogs</h2>
            <p className="blog-preview-intro">Ideas on home, shared spaces and the neighbourhood around us.</p>
          </div>
          <div className="blog-preview-index">
            <p className="blog-preview-list-label lbl">Five blogs to explore</p>
            <ol className="blog-preview-list">
              {BLOG_STORIES.map((story, index) => (
                <li key={story.slug} data-active={active === index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div className="blog-preview-list-copy">
                    <Link href={`/blog/${story.slug}`}>{story.title}</Link>
                    <time dateTime={story.publishedAt}>Published {formatBlogDate(story.publishedAt)}</time>
                  </div>
                  <small>{story.category}</small>
                </li>
              ))}
            </ol>
            <Link className="blog-preview-link" href="/blog">Explore the blog</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
