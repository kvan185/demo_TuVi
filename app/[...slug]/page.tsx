import Link from "next/link";
import { Footer, Header, QuickForm, Sidebar } from "../components";
import { categories, forumThreads, navGroups, pageSummaries, posts, prettifySlug } from "../data";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const path = `/${slug.join("/")}`;
  const matchedPost = posts.find((post) => post.href === path);
  const matchedThread = forumThreads.find((thread) => thread.href === path);
  const group = navGroups.find((item) => item.href === path || item.links.some((link) => link.href === path));
  const category = categories.find((item) => item.href === path);
  const title =
    matchedPost?.title ?? matchedThread?.title ?? category?.label ?? group?.title ?? prettifySlug(slug.at(-1) ?? "TuVi.vn");
  const relatedLinks = group?.links ?? navGroups.flatMap((item) => item.links).slice(0, 12);

  return (
    <>
      <Header />
      <main className="container main-layout page-shell">
        <article className="page-content">
          <nav className="breadcrumb">
            <Link href="/">Trang chủ</Link>
            <span>/</span>
            <span>{title}</span>
          </nav>
          <h1>{title}</h1>
          {path.includes("lap-la-so") ? (
            <ToolPage title={title} path={path} relatedLinks={relatedLinks} />
          ) : matchedPost ? (
            <ArticlePage post={matchedPost} relatedLinks={relatedLinks} />
          ) : matchedThread ? (
            <ThreadPage title={matchedThread.title} relatedLinks={relatedLinks} />
          ) : category ? (
            <CategoryPage title={category.label} path={path} />
          ) : (
            <ToolPage title={title} path={path} relatedLinks={relatedLinks} />
          )}
        </article>
        <Sidebar />
      </main>
      <Footer />
    </>
  );
}

function ArticlePage({
  post,
  relatedLinks
}: {
  post: (typeof posts)[number];
  relatedLinks: { label: string; href: string }[];
}) {
  return (
    <>
      <p className="meta-line">tuvi.vn - {post.date} - {post.category}</p>
      <p className="lead">{post.summary}</p>
      <div className="article-hero">
        <span>{post.category}</span>
      </div>
      {post.paragraphs.map((paragraph) => (
        <p className="article-paragraph" key={paragraph}>
          {paragraph}
        </p>
      ))}
      <section className="reading-block">
        <h2>Nội dung chính</h2>
        <ul className="check-list">
          <li>Tổng quan vận trình và điểm đáng chú ý.</li>
          <li>Gợi ý tham khảo theo công việc, tài lộc, tình cảm và sức khỏe.</li>
          <li>Các liên kết liên quan để người đọc tiếp tục tra cứu.</li>
        </ul>
      </section>
      <RelatedLinks links={relatedLinks} />
    </>
  );
}

function CategoryPage({ title, path }: { title: string; path: string }) {
  const normalized = title.toLowerCase();
  const categoryPosts = posts.filter((post) => post.category.toLowerCase().includes(normalized.split(" ")[0])).slice(0, 6);
  const visiblePosts = categoryPosts.length ? categoryPosts : posts;

  return (
    <>
      <p className="lead">
        {pageSummaries[path] ?? `Danh sách bài viết thuộc chuyên mục ${title}, được trình bày theo bố cục thư viện của TuVi.vn.`}
      </p>
      <div className="category-posts">
        {visiblePosts.map((post) => (
          <article className="category-post" key={post.href}>
            <Link href={post.href}>
              <h2>{post.title}</h2>
            </Link>
            <p className="meta-line">tuvi.vn - {post.date}</p>
            <p>{post.summary}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function ThreadPage({ title, relatedLinks }: { title: string; relatedLinks: { label: string; href: string }[] }) {
  return (
    <>
      <p className="lead">
        Đây là trang mô phỏng khu vực chờ luận lá số, nơi người dùng đăng câu hỏi và nhận phản hồi từ cộng đồng.
      </p>
      <section className="thread-card">
        <h2>{title}</h2>
        <p>
          Lá số đã được tiếp nhận. Khu vực này giữ đúng kiểu route <code>-t{"{id}"}</code> của TuVi.vn và có thể nối với hệ thống bình
          luận, tài khoản, ảnh lá số trong bước tích hợp dữ liệu thật.
        </p>
      </section>
      <RelatedLinks links={relatedLinks} />
    </>
  );
}

function ToolPage({
  title,
  path,
  relatedLinks
}: {
  title: string;
  path: string;
  relatedLinks: { label: string; href: string }[];
}) {
  const summary =
    pageSummaries[path] ??
    "Công cụ tra cứu được dựng theo layout TuVi.vn, gồm phần nhập thông tin, khối luận giải mẫu và liên kết nội bộ.";
  const isCalendar = path.includes("lich") || path.includes("ngay") || path.includes("doi-ngay");
  const isQue = path.includes("que");

  return (
    <>
      <p className="lead">{summary}</p>
      {path.includes("lap-la-so") ? (
        <QuickForm />
      ) : (
        <form className="tool-form">
          <div className="form-grid">
            <label>
              Họ tên
              <input placeholder="Nhập họ tên" />
            </label>
            <label>
              Năm sinh
              <select defaultValue="1990">
                {Array.from({ length: 60 }, (_, i) => 1960 + i).map((year) => (
                  <option key={year}>{year}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="form-grid">
            <label>
              {isCalendar ? "Ngày cần xem" : isQue ? "Số quẻ" : "Mục đích"}
              <select>
                <option>{isCalendar ? "10/06/2026" : isQue ? "Gieo quẻ hôm nay" : "Xem tổng quan"}</option>
                <option>{isCalendar ? "Chọn ngày khác" : isQue ? "Xin quẻ công việc" : "Xem chi tiết"}</option>
              </select>
            </label>
            <label>
              Giới tính
              <select>
                <option>Nam</option>
                <option>Nữ</option>
              </select>
            </label>
          </div>
          <button type="button">Xem kết quả</button>
        </form>
      )}
      <section className="reading-block result-preview">
        <h2>Kết quả tham khảo</h2>
        <p>
          Thông tin được trình bày theo dạng tổng quan, điểm tốt, điểm cần lưu ý và gợi ý hành động. Phần tính toán thật
          có thể được nối sau bằng API hoặc thư viện tử vi/lịch âm.
        </p>
      </section>
      <RelatedLinks links={relatedLinks} />
    </>
  );
}

function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <section className="related">
      <h2>Liên kết liên quan</h2>
      <div className="tool-grid">
        {links.map((item) => (
          <Link href={item.href} className="tool-tile" key={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
