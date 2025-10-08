import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { getPostBySlug, getPosts } from "../../data/posts";

type PostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getPosts();
  const index = allPosts.findIndex((item) => item.slug === post.slug);
  const previous = index > 0 ? allPosts[index - 1] : undefined;
  const next = index < allPosts.length - 1 ? allPosts[index + 1] : undefined;

  return (
    <>
      <SiteHeader compact />
      <main className="post">
        <article className="post__content">
          <header className="post__header">
            <p className="post__meta">
              {post.displayDate} - {post.category}
            </p>
            <h1>{post.title}</h1>
            <p className="post__lede">{post.lede}</p>
            <Image
              className="post__hero"
              src={post.heroImage}
              alt={post.heroAlt}
              width={1600}
              height={900}
              priority
            />
          </header>

          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, indexParagraph) => (
                <p key={indexParagraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <footer className="post__footer">
            {post.cta ? (
              <p>
                {post.cta.message}{" "}
                <Link href={post.cta.linkHref}>{post.cta.linkLabel}</Link>.
              </p>
            ) : null}
            <nav className="post__navigation" aria-label="Bài viết khác">
              {previous ? (
                <Link className="link" href={`/posts/${previous.slug}`}>
                  ← {previous.title}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link className="link" href={`/posts/${next.slug}`}>
                  {next.title} →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </footer>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
