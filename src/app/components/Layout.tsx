import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from "lucide-react";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/activities", label: "نشاطاتنا" },
  { to: "/students", label: "طلبتنا المتفوقون" },
  { to: "/apply", label: "التقديم" },
  { to: "/contact", label: "اتصل بنا" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();

  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="top-contact">
            <a href="tel:+9647701234567"><Phone size={15} /> +964 770 123 4567</a>
            <span><MapPin size={15} /> السيدية – الشارع التجاري</span>
          </div>
          <div className="socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="فيسبوك"><Facebook size={17} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="إنستغرام"><Instagram size={17} /></a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container nav-wrap">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img src="/images/logo.jpg" alt="شعار مدرسة ضوء القمر" />
            <div><strong>مدرسة ضوء القمر</strong><span>الأهلية المختلطة</span></div>
          </Link>
          <nav className={open ? "nav open" : "nav"} aria-label="القائمة الرئيسية">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <Link className="btn nav-apply" to="/apply" onClick={() => setOpen(false)}>سجّل الآن</Link>
          </nav>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="فتح القائمة">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main key={location.pathname}><Outlet /></main>
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-about">
            <div className="footer-brand">
              <div className="logo-inverse"><img src="/images/logo.jpg" alt="" /></div>
              <div><strong>مدرسة ضوء القمر</strong><span>الأهلية المختلطة</span></div>
            </div>
            <p>نصنع بيئة تعليمية آمنة وملهمة، تكتشف مواهب أبنائنا وتمنحهم المعرفة والثقة ليضيئوا مستقبل العراق.</p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="فيسبوك"><Facebook /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="إنستغرام"><Instagram /></a>
            </div>
          </div>
          <div>
            <h3>روابط سريعة</h3>
            <ul className="footer-links">
              {links.map((link) => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3>تواصل معنا</h3>
            <ul className="contact-list">
              <li><MapPin /> السيدية – الشارع التجاري مقابل قاعة أعزاز</li>
              <li><Phone /> <span dir="ltr">0773 262 5728</span></li>
              <li><Phone /> <span dir="ltr">0773 262 5737</span></li>
            </ul>
          </div>
          <div>
            <h3>النشرة المدرسية</h3>
            <p>اشترك لتصلك أخبار المدرسة ومواعيد التسجيل.</p>
            {subscribed ? <div className="success-mini">شكرًا لاشتراكك معنا</div> : (
              <form className="subscribe" onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
                <input type="email" aria-label="البريد الإلكتروني" placeholder="بريدك الإلكتروني" required />
                <button aria-label="اشتراك"><Send size={18} /></button>
              </form>
            )}
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} مدرسة ضوء القمر الأهلية. جميع الحقوق محفوظة.</div>
      </footer>
    </div>
  );
}
