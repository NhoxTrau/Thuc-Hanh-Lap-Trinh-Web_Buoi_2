import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>© 2025 Minh Thiện. Thiết kế &amp; phát triển với sự tận tâm.</p>
      <Link href="#top" className="link">
        Lên đầu trang
      </Link>
    </footer>
  );
}
