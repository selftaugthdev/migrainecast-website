import { Background } from "@/components/Background";
import { FoodWeatherTrackingCallout } from "@/components/FoodWeatherTrackingCallout";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { BASE_URL, buildAlternates } from "@/lib/seo";

const ARTICLE_PROSE_CLASS = `prose prose-invert prose-lg max-w-none
              prose-headings:font-display prose-headings:font-normal prose-headings:text-[#292562]
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-text-muted prose-p:leading-relaxed
              prose-a:text-accent-soft prose-a:no-underline hover:prose-a:underline
              prose-strong:text-text prose-strong:font-semibold
              prose-ul:text-text-muted prose-ol:text-text-muted
              prose-li:marker:text-accent/50
              prose-blockquote:border-accent prose-blockquote:bg-white/[0.02] prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
              prose-code:text-accent-soft prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none`;

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found — MigraineCast",
    };
  }

  return {
    title: `${post.title} — MigraineCast Blog`,
    description: post.excerpt,
    alternates: buildAlternates(`/blog/${slug}`, locale),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug, locale } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const firstSection = locale === "en" && slug === "foods-that-trigger-migraines"
    ? post.content.indexOf("<h2>")
    : -1;
  const intro = firstSection > 0 ? post.content.slice(0, firstSection) : null;
  const articleBody = intro ? post.content.slice(firstSection) : post.content;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      "@type": "Organization",
      name: "MigraineCast",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "MigraineCast",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/Migraine Cast LOGO DARK MODE.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/blog/${slug}`,
    },
    articleSection: post.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Background />

      <article className="pt-[140px] pb-20 relative z-10">
        <div className="max-w-[720px] mx-auto px-6">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent-soft transition-colors mb-12 group"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-none stroke-current stroke-2 group-hover:-translate-x-1 transition-transform"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm text-accent-soft font-medium">
                {post.category}
              </span>
              <span className="w-1 h-1 bg-text-subtle rounded-full" />
              <span className="text-sm text-text-subtle">{post.date}</span>
            </div>

            <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-normal leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-xl text-text-muted leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          {/* Article image */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#15132d] mb-12 shadow-[0_20px_70px_rgba(37,33,92,0.18)]">
            <Image
              src={post.image ?? "/hero-bg.jpg"}
              alt={post.imageAlt ?? `${post.title} — MigraineCast`}
              width={1200}
              height={675}
              className="w-full aspect-[16/7] object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#15132d]/35 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Content */}
          {intro ? (
            <div className={ARTICLE_PROSE_CLASS}>
              <div dangerouslySetInnerHTML={{ __html: intro }} />
              <FoodWeatherTrackingCallout locale={locale} />
              <div dangerouslySetInnerHTML={{ __html: articleBody }} />
            </div>
          ) : (
            <div className={ARTICLE_PROSE_CLASS} dangerouslySetInnerHTML={{ __html: articleBody }} />
          )}

          {/* App CTA */}
          <section className="mt-16 overflow-hidden rounded-3xl border border-[#8b7cf6]/25 bg-gradient-to-br from-[#eeebff] via-[#e5e0ff] to-[#f4f1ff] px-6 py-10 sm:px-10 sm:py-12">
            <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_180px]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6154d8]">Track the pattern</p>
                <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-[#292562]">Make your next appointment more useful.</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#403b79]">Log attacks, symptoms, treatment response, and local weather in one place with MigraineCast.</p>
                <a
                  href="https://apps.apple.com/us/app/migraine-cast/id6754256278?ppid=49039837-f866-4209-b1b3-4ee7ac306f82"
                  className="mt-6 inline-flex rounded-full bg-[#4b3cc4] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#392ca5]"
                >
                  Download MigraineCast
                </a>
              </div>
              <div className="mx-auto w-36 sm:w-44">
                <Image
                  src="/migrainecast-forecast-iphone-17-pro-max.png"
                  alt="MigraineCast app forecast screen"
                  width={1320}
                  height={2868}
                  className="h-auto w-full rounded-[1.7rem] shadow-[0_16px_30px_rgba(41,37,98,0.28)]"
                />
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-white/10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-accent-soft hover:gap-3 transition-all font-medium"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-none stroke-current stroke-2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to all articles
            </Link>
          </footer>
        </div>
      </article>
    </>
  );
}
