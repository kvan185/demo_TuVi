import Link from "next/link";
import { CalendarDays, ChevronDown, Clock3, Compass, Menu, Search, Sparkles, Star, UserRound } from "lucide-react";
import { categories, forumThreads, navGroups, posts } from "./data";

export function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Trang tử vi cổ học hàng đầu Việt Nam</span>
          <span>Hotline/Zalo: 0969.975.886</span>
        </div>
      </div>
      <div className="container brand-row">
        <Link href="/" className="brand" aria-label="TuVi.vn">
          <span className="brand-mark">TV</span>
          <span>
            <strong>TuVi.vn</strong>
            <small>Tử vi cổ học hàng đầu Việt Nam</small>
          </span>
        </Link>
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Tìm kiếm tử vi, lịch, phong thủy..." />
        </div>
        <button className="account-button" aria-label="Tài khoản">
          <UserRound size={18} />
          Đăng nhập
        </button>
      </div>
      <nav className="main-nav">
        <div className="container nav-inner">
          <Link href="/" className="nav-home">
            <Menu size={18} />
            Trang chủ
          </Link>
          {navGroups.map((group) => (
            <div className="nav-item" key={group.href}>
              <Link href={group.href}>
                {group.title}
                <ChevronDown size={14} />
              </Link>
              <div className="dropdown">
                {group.links.map((item) => (
                  <Link href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {navGroups.map((group) => (
          <section key={group.href}>
            <h3>{group.title}</h3>
            {group.links.slice(0, 7).map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </section>
        ))}
        <section>
          <h3>Chuyên mục khác</h3>
          {categories.slice(0, 7).map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </section>
      </div>
      <div className="copyright">Copyright © 2020 Tuvi.vn, All Rights Reserved</div>
    </footer>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <section className="ad-box">
        <span>Vị trí quảng cáo</span>
        <strong>Liên hệ đặt banner</strong>
        <small>Hotline / Zalo hỗ trợ booking</small>
        <b>0969.975.886</b>
      </section>
      <section className="widget">
        <h3>Chuyên mục</h3>
        <div className="tag-list">
          {categories.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </section>
      <section className="widget calendar-widget">
        <h3>Âm lịch - Dương lịch</h3>
        <div className="date-card">
          <CalendarDays size={28} />
          <span>Thứ 4, 10/06/2026</span>
          <strong>25 Tháng 4</strong>
          <small>Ngày Ất Mão, tháng Quý Tỵ</small>
        </div>
        <QuickCalendar />
      </section>
      <section className="widget">
        <h3>Chờ lá số</h3>
        <div className="thread-list">
          {forumThreads.map((thread) => (
            <Link href={thread.href} key={thread.href}>
              {thread.title}
            </Link>
          ))}
        </div>
      </section>
    </aside>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">TuVi.vn</span>
          <h1>Trang tử vi cổ học hàng đầu Việt Nam</h1>
          <p>Lập lá số, xem vận hạn, lịch âm dương, gieo quẻ và tra cứu phong thủy trong một trải nghiệm quen thuộc.</p>
          <div className="hero-actions">
            <Link href="/lap-la-so-tu-vi">Lập lá số tử vi</Link>
            <Link href="/lich-van-nien-hom-nay">Xem lịch hôm nay</Link>
          </div>
        </div>
        <QuickForm />
      </div>
    </section>
  );
}

export function QuickForm() {
  return (
    <form className="quick-form">
      <h2>Lập lá số tử vi</h2>
      <label>
        Họ Tên
        <input placeholder="Nhập họ tên" />
      </label>
      <div className="form-grid">
        <label>
          Ngày sinh
          <select defaultValue="10">
            {Array.from({ length: 31 }, (_, i) => (
              <option key={i + 1}>{i + 1}</option>
            ))}
          </select>
        </label>
        <label>
          Tháng sinh
          <select defaultValue="6">
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1}>Tháng {i + 1}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-grid">
        <label>
          Giờ sinh
          <select defaultValue="7">
            {Array.from({ length: 24 }, (_, i) => (
              <option key={i}>{i} Giờ</option>
            ))}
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
      <div className="form-grid">
        <label>
          Năm xem
          <select defaultValue="2026">
            {Array.from({ length: 9 }, (_, i) => 2022 + i).map((year) => (
              <option key={year}>{year}</option>
            ))}
          </select>
        </label>
        <label>
          Lịch
          <select>
            <option>Lịch dương</option>
            <option>Lịch âm</option>
          </select>
        </label>
      </div>
      <button type="button">Lập lá số</button>
    </form>
  );
}

export function QuickCalendar() {
  return (
    <form className="mini-calendar">
      <label>
        Ngày cần tìm
        <div className="triple-input">
          <select defaultValue="10">
            {Array.from({ length: 31 }, (_, i) => (
              <option key={i + 1}>{i + 1}</option>
            ))}
          </select>
          <select defaultValue="6">
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1}>Tháng {i + 1}</option>
            ))}
          </select>
          <select defaultValue="2026">
            {Array.from({ length: 21 }, (_, i) => 2020 + i).map((year) => (
              <option key={year}>{year}</option>
            ))}
          </select>
        </div>
      </label>
      <button type="button">Tìm ngay</button>
    </form>
  );
}

export function PostList() {
  return (
    <section className="content-section">
      <div className="section-heading">
        <h2>Kiến thức tử vi</h2>
        <Link href="/thu-vien-tu-vi">Xem thêm</Link>
      </div>
      <div className="post-list">
        {posts.map((post, index) => (
          <article className="post-card" key={post.href}>
            <div className="post-thumb">
              <Star size={28} />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <Link href={post.href}>
                <h3>{post.title}</h3>
              </Link>
              <p className="meta">
                <Clock3 size={14} />
                tuvi.vn - {post.date} - {post.category}
              </p>
              <p>{post.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ToolGrid() {
  return (
    <section className="content-section">
      <div className="section-heading">
        <h2>Công cụ phổ biến</h2>
      </div>
      <div className="tool-grid">
        {navGroups.flatMap((group) => group.links.slice(0, 4)).map((item) => (
          <Link className="tool-tile" href={item.href} key={item.href}>
            <Sparkles size={18} />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CategoryStrip() {
  return (
    <section className="category-strip">
      <div className="container category-inner">
        <strong>Chuyên mục</strong>
        {categories.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function AlmanacPanel() {
  return (
    <section className="content-section almanac-panel">
      <div>
        <p className="panel-kicker">Hôm nay</p>
        <h2>Thứ 4, 10/06/2026</h2>
        <p>Âm lịch: 25 tháng 4, ngày Ất Mão, tháng Quý Tỵ.</p>
      </div>
      <div className="good-hours">
        {["Mùi", "Tý", "Dần", "Mão", "Ngọ", "Dậu"].map((hour) => (
          <span key={hour}>{hour}</span>
        ))}
      </div>
      <Link href="/lich-van-nien-hom-nay" className="detail-link">
        <Compass size={17} />
        Xem chi tiết
      </Link>
    </section>
  );
}
