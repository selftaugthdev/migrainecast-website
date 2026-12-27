import { BlogEmailSignup } from "@/components/BlogEmailSignup";
import { getPostdromeSignup } from "@/lib/leadMagnetForms";
import { BlogConversionCTA } from "@/components/BlogConversionCTA";
import { Background } from "@/components/Background";
import { FoodWeatherTrackingCallout } from "@/components/FoodWeatherTrackingCallout";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { BASE_URL, buildAlternates, localizedUrl, localesForPath } from "@/lib/seo";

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

function seoImage(image: string) {
  return new URL(image, BASE_URL).href;
}

function formatEditorialDate(value: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(value));
}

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

  const path = `/blog/${slug}`;
  const title = post.editorial?.exactTitle ? post.title : `${post.title} — MigraineCast Blog`;
  const shareImage = seoImage(post.editorial?.socialImage ?? post.image ?? "/hero-bg.jpg");
  return {
    title,
    description: post.editorial?.metaDescription ?? post.excerpt,
    alternates: buildAlternates(path, locale),
    ...(post.editorial ? {
      openGraph: {
        type: "article",
        title,
        description: post.editorial?.metaDescription ?? post.excerpt,
        url: localizedUrl(path, locale),
        images: [{ url: shareImage }],
        publishedTime: new Date(post.date + " UTC").toISOString(),
        ...(post.editorial.dateModified
          ? { modifiedTime: new Date(post.editorial.dateModified).toISOString() }
          : {}),
      },
      twitter: { card: "summary_large_image", title, description: post.editorial?.metaDescription ?? post.excerpt, images: [shareImage] },
    } : {}),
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

  const path = `/blog/${slug}`;
  const canonicalLocale = localesForPath(path).includes(locale) ? locale : localesForPath(path)[0];
  const canonical = localizedUrl(path, canonicalLocale);
  const editorial = post.editorial;
  const postdromeSignup = getPostdromeSignup(slug, locale);
  const breadcrumbs = [
    { name: "Home", url: localizedUrl("/", canonicalLocale) },
    { name: "Blog", url: localizedUrl("/blog", canonicalLocale) },
    { name: post.title, url: canonical },
  ];
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": editorial ? "BlogPosting" : "Article",
    headline: post.title,
    description: post.editorial?.metaDescription ?? post.excerpt,
    datePublished: new Date(post.date + " UTC").toISOString(),
    ...(editorial?.dateModified ? { dateModified: new Date(editorial.dateModified).toISOString() } : {}),
    ...(editorial ? {
      "@id": `${canonical}#article`,
      inLanguage: canonicalLocale,
      image: [seoImage(post.image ?? "/hero-bg.jpg")],
      ...(editorial.author ? { author: {
        "@type": editorial.author.type,
        name: editorial.author.name,
        ...(editorial.author.url ? { url: editorial.author.url } : {}),
      } } : {}),
    } : { author: { "@type": "Organization", name: "MigraineCast", url: BASE_URL } }),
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
      "@id": canonical,
    },
    articleSection: post.category,
  };

  // Escape the HTML embed context even when a title contains "<".
  const jsonLd = (value: object) => JSON.stringify(value).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }}
      />
      {editorial && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      )}
      <Background />

      <article className="pt-[140px] pb-20 relative z-10">
        <div className="max-w-[720px] mx-auto px-6">
          {editorial ? (
            <nav aria-label="Breadcrumb" className="mb-12 text-sm text-text-muted">
              <ol className="flex flex-wrap items-baseline gap-2">
                {breadcrumbs.map(({ name, url }, index) => (
                  <li key={url} className="flex items-baseline gap-2">
                    {index > 0 && <span aria-hidden="true">/</span>}
                    {index === breadcrumbs.length - 1
                      ? <span aria-current="page">{name}</span>
                      : <Link className="hover:underline" href={url}>{name}</Link>}
                  </li>
                ))}
              </ol>
            </nav>
          ) : (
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
          )}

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

            {editorial && (editorial.author || editorial.dateModified) && (
              <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
                {editorial.author && (
                  <span>By {editorial.author.url ? (
                    <Link href={editorial.author.url} className="hover:underline">{editorial.author.name}</Link>
                  ) : editorial.author.name}{editorial.author.role ? `, ${editorial.author.role}` : ""}</span>
                )}
                {editorial.dateModified && (
                  <span>Updated <time dateTime={editorial.dateModified}>{formatEditorialDate(editorial.dateModified)}</time></span>
                )}
              </div>
            )}

            <p className="text-xl text-text-muted leading-relaxed">
              {post.excerpt}
            </p>
            {editorial?.safetyNotice?.length ? (
              <aside aria-label="Important safety information" className="mt-6 rounded-2xl border-2 border-[#a34c3b] bg-[#fff4ee] p-5 text-[#47251f]">
                <h2 className="mb-3 text-base font-semibold">Important safety information</h2>
                {editorial.safetyNotice.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "font-semibold leading-relaxed" : "mt-3 leading-relaxed"}>
                    {paragraph}
                  </p>
                ))}
              </aside>
            ) : null}

          </header>

          {/* The postdrome illustration appears at its relevant step in the article. */}
          {slug !== "postdrome-migraine-hangover" && <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#15132d] mb-12 shadow-[0_20px_70px_rgba(37,33,92,0.18)]">
            <Image
              src={post.image ?? "/hero-bg.jpg"}
              alt={post.imageAlt ?? `${post.title} — MigraineCast`}
              width={1200}
              height={675}
              className={editorial?.uncroppedImage ? "h-auto w-full object-contain" : "w-full aspect-[16/7] object-cover"}
              priority
            />
            {!editorial?.uncroppedImage && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#15132d]/35 via-transparent to-transparent pointer-events-none" />
            )}
          </div>}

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

          {editorial?.aiDisclosure && (
            <p className="mt-8 text-sm text-text-muted">{editorial.aiDisclosure}</p>
          )}

          {postdromeSignup && <BlogEmailSignup form={postdromeSignup} />}

          {/* Article authors should not embed a separate App Store CTA in the body. */}
          {/* App CTA */}
          <section className="mt-16 overflow-hidden rounded-3xl border border-[#8b7cf6]/25 bg-gradient-to-br from-[#eeebff] via-[#e5e0ff] to-[#f4f1ff] px-6 py-10 sm:px-10 sm:py-12">
            <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_180px]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6154d8]">{editorial?.cta ? "MigraineCast for iPhone" : "Track the pattern"}</p>
                <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-[#292562]">{editorial?.cta?.heading ?? "Make your next appointment more useful."}</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#403b79]">{editorial?.cta?.description ?? "Log attacks, symptoms, treatment response, and local weather in one place with MigraineCast."}</p>
                <BlogConversionCTA
                  slug={post.slug}
                  locale={locale}
                  className="mt-6 inline-flex rounded-full bg-[#4b3cc4] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#392ca5]"
                >
                  {editorial?.cta?.label ?? "Download MigraineCast"}
                </BlogConversionCTA>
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
