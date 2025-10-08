import Image from "next/image";
import Link from "next/link";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { posts } from "./data/posts";

const featuredPosts = posts.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <SiteHeader>
        <div className="hero">
          <div className="hero__content">
            <p className="eyebrow">Xin chào, tôi là Thiện đây</p>
            <h1>Nhà phát triển web &amp; người kể chuyện kỹ thuật số</h1>
            <p>
              Tôi xây dựng trải nghiệm web mượt mà, kể những câu chuyện giàu cảm
              hứng về công nghệ và giúp thương hiệu bật phá trên môi trường số.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                Xem dự án tiêu biểu
              </a>
              <Link className="btn btn--ghost" href="/blog">
                Đọc blog
              </Link>
            </div>
          </div>
          <div className="hero__media">
            <Image
              src="https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=1200&q=80"
              alt="Bàn làm việc sáng tạo với laptop và sổ tay"
              width={1200}
              height={900}
              priority
            />
          </div>
        </div>
      </SiteHeader>

      <main>
        <section className="section about" id="about">
          <div className="section__intro">
            <h2>Về tôi</h2>
            <p>
              Kết hợp giữa tư duy thiết kế và kỹ thuật, tôi tạo ra những sản phẩm
              có chiều sâu, đặt trải nghiệm người dùng lên hàng đầu.
            </p>
          </div>
          <div className="about__grid">
            <article className="about__card">
              <h3>Lập trình front-end</h3>
              <p>
                Chuyên về React, TypeScript, Tailwind CSS và các công nghệ hiện
                đại giúp xây dựng giao diện linh hoạt, tối ưu hiệu năng.
              </p>
            </article>
            <article className="about__card">
              <h3>Thiết kế trải nghiệm</h3>
              <p>
                Tôi yêu thích nghiên cứu hành vi, tạo wireframe, prototype và
                phối hợp với đội thiết kế để đưa ra giải pháp toàn diện.
              </p>
            </article>
            <article className="about__card">
              <h3>Viết &amp; chia sẻ kiến thức</h3>
              <p>
                Tác giả blog &quot;Code kể chuyện&quot; với hàng chục bài viết về
                công nghệ, tư duy sản phẩm và câu chuyện nghề nghiệp.
              </p>
            </article>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section__intro">
            <h2>Dự án nổi bật</h2>
            <p>
              Một vài dự án gần đây thể hiện sự kết hợp giữa code sạch,
              storytelling và trải nghiệm tinh tế.
            </p>
          </div>
          <div className="card-grid">
            <article className="project-card">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                alt="Giao diện dashboard hiện thị dữ liệu realtime"
                width={1200}
                height={900}
              />
              <div className="project-card__body">
                <h3>InsightFlow Analytics</h3>
                <p>
                  Nền tảng phân tích dữ liệu realtime cho startup fintech, tối ưu
                  UI/UX và giảm 45% thời gian ra quyết định.
                </p>
                <a href="#" className="link">
                  Xem case study
                </a>
              </div>
            </article>
            <article className="project-card">
              <Image
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80"
                alt="Giao diện website kể chuyện bằng hình ảnh"
                width={1200}
                height={900}
              />
              <div className="project-card__body">
                <h3>StoryTrail</h3>
                <p>
                  Trang web kể chuyện tương tác cho dự án du lịch cộng đồng, tăng
                  3 lần lượng đặt tour chỉ sau 2 tháng.
                </p>
                <a href="#" className="link">
                  Khám phá câu chuyện
                </a>
              </div>
            </article>
            <article className="project-card">
              <Image
                src="https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80"
                alt="Ứng dụng di động với giao diện sáng tạo"
                width={1200}
                height={900}
              />
              <div className="project-card__body">
                <h3>Mindful Minutes</h3>
                <p>
                  Ứng dụng thiền với gamification nhẹ nhàng, được Apple vinh danh
                  trên App Store Việt Nam năm 2024.
                </p>
                <a href="#" className="link">
                  Xem giao diện
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section blog" id="blog">
          <div className="section__intro">
            <h2>Bài viết mới</h2>
            <p>
              Tổng hợp những suy ngẫm, bài học và kinh nghiệm từ hành trình làm
              sản phẩm của tôi.
            </p>
          </div>
          <div className="card-grid">
            {featuredPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <Image
                  src={post.heroImage}
                  alt={post.heroAlt}
                  width={1200}
                  height={900}
                />
                <div className="blog-card__body">
                  <p className="blog-card__meta">
                    {post.displayDate} - {post.category}
                  </p>
                  <h3>
                    <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="blog__cta">
            <Link className="btn btn--secondary" href="/blog">
              Xem tất cả bài viết
            </Link>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="section__intro">
            <h2>Kết nối cùng tôi</h2>
            <p>Hãy kể tôi nghe về ý tưởng của bạn. Tôi sẽ phản hồi trong 24 giờ.</p>
          </div>
          <div className="contact__grid">
            <form className="contact__form" action="#" method="post">
              <label htmlFor="name">Họ và tên</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Nguyễn Văn A"
                required
              />

              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="ban@example.com"
                required
              />

              <label htmlFor="phone">Số điện thoại</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="0123456789"
                required
              />

              <label htmlFor="message">Lời nhắn</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Mình muốn hợp tác dự án..."
                required
              />

              <button type="submit" className="btn btn--primary">
                Gửi lời nhắn
              </button>
            </form>
            <div className="contact__info">
              <h3>Chương trình trong tháng 10</h3>
              <ul>
                <li>Workshop: Phương pháp thiết kế một website đẹp mắt</li>
                <li>Workshop storytelling: Nhóm nhỏ từ 5 người</li>
                <li>Mentor 1-1: Thứ 4 và Thứ 7 hằng tuần</li>
              </ul>
              <div className="contact__links">
                <a href="mailto:thienpham5301@example.com">
                  thienpham5301@example.com
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener">
                  LinkedIn
                </a>
                <a href="https://www.behance.net" target="_blank" rel="noopener">
                  Behance
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
