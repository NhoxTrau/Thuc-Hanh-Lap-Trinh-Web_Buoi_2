import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { posts } from "../data/posts";

export const metadata: Metadata = {
  title: "Blog của Minh Thiện",
  description:
    "Những bài viết mới nhất về phát triển web, storytelling và sự nghiệp tự do."
};

export default function BlogPage() {
  return (
    <>
      <SiteHeader compact>
        <div className="blog-hero">
          <div className="blog-hero__content">
            <h1>Tập trung vào người dùng</h1>
            <p>
              Những câu chuyện về công nghệ, sản phẩm và phong cách sống sáng tạo
              được cập nhật mỗi tuần.
            </p>
            <div className="tag-list" role="list">
              <button className="tag" type="button">
                Thiết kế sản phẩm
              </button>
              <button className="tag" type="button">
                Kỹ thuật
              </button>
              <button className="tag" type="button">
                Sự nghiệp
              </button>
              <button className="tag" type="button">
                Làm việc tự do
              </button>
            </div>
          </div>
          <div className="blog-hero__media">
            <Image
              src="https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=80"
              alt="Cuốn tạp chí màu và laptop trên bàn gỗ"
              width={1200}
              height={900}
              priority
            />
          </div>
        </div>
      </SiteHeader>

      <main>
        <section
          className="section section--tight blog-listing"
          aria-label="Danh sách bài viết"
        >
          {posts.map((post) => (
            <article className="blog-listing__item" key={post.slug}>
              <Image
                src={post.heroImage}
                alt={post.heroAlt}
                width={1200}
                height={900}
              />
              <div className="blog-listing__body">
                <p className="blog-card__meta">
                  {post.displayDate} • {post.category}
                </p>
                <h2>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.summary}</p>
                <Link className="link" href={`/posts/${post.slug}`}>
                  Đọc tiếp
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className="section newsletter" aria-labelledby="newsletter-heading">
          <div className="newsletter__inner">
            <div>
              <h2 id="newsletter-heading">Đăng ký nhận bản tin mới</h2>
              <p>
                Nhận newsletter mỗi thứ Hai với những câu chuyện hữu ích và tip
                thực chiến.
              </p>
            </div>
            <form className="newsletter__form" action="#" method="post">
              <label className="sr-only" htmlFor="newsletter-email">
                Email
              </label>
              <input
                type="email"
                id="newsletter-email"
                name="email"
                placeholder="ban@example.com"
                required
              />
              <button type="submit" className="btn btn--secondary">
                Đăng ký
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
