import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { activities, ActivityCard, SectionTitle } from "../components/Shared";

const slides = [
  { image: "/images/11.jpg", kicker: "تعليم يصنع المستقبل", title: "مدرسة تعليمية متكاملة مجازة من قبل وزارة التربية العراقية", text: "بيئة تربوية آمنة تجمع بين المعرفة والقيم وتنمّي شخصية الطالب." },
  { image: "/images/22.jpg", kicker: "نواكب التطور", title: "بالتعليم المستمر وفق أحدث طرق التدريس", text: "كادر متخصص ومناهج حديثة تضع الطالب في قلب التجربة التعليمية." },
  { image: "/images/33.jpg", kicker: "نفخر بأبنائنا", title: "خريجونا كوكبة من الأطباء والمهندسين والعسكريين", text: "نزرع اليوم بذور التميز لنحصد غدًا جيلاً يبني وطنه بثقة." },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setCurrent((v) => (v + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);
  const move = (amount: number) => setCurrent((current + amount + slides.length) % slides.length);

  return (
    <>
      <section className="hero">
        {slides.map((slide, i) => (
          <div className={`hero-slide ${i === current ? "active" : ""}`} key={slide.image} style={{ backgroundImage: `url(${slide.image})` }}>
            <div className="hero-overlay" />
            <div className="container hero-content">
              <span className="hero-kicker"><Sparkles size={16} /> {slide.kicker}</span>
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
              <div className="hero-actions">
                <Link className="btn btn-light" to="/apply">ابدأ رحلة طفلك <ArrowLeft size={18} /></Link>
                <Link className="btn btn-ghost" to="/contact">تعرّف علينا</Link>
              </div>
            </div>
          </div>
        ))}
        <div className="hero-controls">
          <button onClick={() => move(-1)} aria-label="الشريحة السابقة"><ChevronRight /></button>
          <div>{slides.map((_, i) => <button key={i} className={i === current ? "dot active" : "dot"} onClick={() => setCurrent(i)} aria-label={`الشريحة ${i + 1}`} />)}</div>
          <button onClick={() => move(1)} aria-label="الشريحة التالية"><ChevronLeft /></button>
        </div>
        <div className="hero-stats container">
          <div><strong>+15</strong><span>عامًا من العطاء</span></div>
          <div><strong>+800</strong><span>طالب وطالبة</span></div>
          <div><strong>+45</strong><span>كادر تربوي</span></div>
        </div>
      </section>

      <section className="about-section section">
        <div className="container about-grid">
          <div className="about-image">
            <img src="/images/44.jpg" alt="طالبة تتعلم الكتابة باللغة العربية" />
            <div className="experience"><strong>15+</strong><span>سنة من<br />الخبرة</span></div>
          </div>
          <div className="about-content">
            <span className="eyebrow">من نحن</span>
            <h2>نضيء دروب المعرفة<br /><em>لأجيال المستقبل</em></h2>
            <p>نحن من المدارس المهمة في المنطقة، ونهتم بتعليم الأطفال وتنمية شخصياتهم في بيئة آمنة ومحفزة. نؤمن بأن كل طفل يمتلك طاقة فريدة، ونعمل على اكتشافها وتطويرها بأساليب تعليمية حديثة تجمع بين الفهم والتطبيق والمرح.</p>
            <div className="feature-list">
              <div><ShieldCheck /><span><b>بيئة آمنة</b><small>رعاية متكاملة لكل طالب</small></span></div>
              <div><BookOpenCheck /><span><b>تعليم حديث</b><small>مناهج ووسائل تفاعلية</small></span></div>
              <div><HeartHandshake /><span><b>قيم راسخة</b><small>أخلاق وتعاون وانتماء</small></span></div>
            </div>
            <Link className="text-link" to="/contact">اكتشف قصتنا <ArrowLeft /></Link>
          </div>
        </div>
      </section>

      <section className="students-preview section">
        <div className="container">
          <div className="title-row">
            <SectionTitle eyebrow="قصص نجاح" title="طلبتنا الناجحون" text="ثمرة الجهد والمثابرة، ونماذج مشرقة نفتخر بها." />
            <Link className="outline-link" to="/students">عرض جميع الطلبة <ArrowLeft size={17} /></Link>
          </div>
          <div className="student-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <article className="student-card" key={i}>
                <div className="student-photo"><img src="/images/st1.jpg" alt="الطالب علي محمد علي" /><span><GraduationCap /></span></div>
                <h3>علي محمد علي</h3><p>الصف السادس الابتدائي</p><strong>معدل 98.6%</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="activities-section section">
        <div className="container"><SectionTitle eyebrow="يوميات المدرسة" title="أحدث النشاطات" text="لحظات نابضة بالتعلم والفرح نصنعها كل يوم مع طلبتنا." /></div>
        <div className="activity-marquee">
          <div className="activity-track">
            {[...activities, ...activities].map((item, i) => <ActivityCard item={item} key={i} />)}
          </div>
        </div>
      </section>

      <section className="smart-section section">
        <div className="container">
          <SectionTitle eyebrow="لوحة الشرف" title="نجوم ضوء القمر" text="خمسة طلبة تألقوا بعلمهم وأخلاقهم هذا الشهر." />
          <div className="smart-grid">
            {Array.from({ length: 5 }, (_, i) => (
              <article className={`smart-card ${i === 2 ? "featured" : ""}`} key={i}>
                <div className="smart-rank">{i + 1}</div>
                <img src="/images/smart1.jpg" alt="الطالب علي محمد علي" />
                <h3>علي محمد علي</h3><p>متفوق الشهر</p>
                <div className="stars">★★★★★</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial section">
        <div className="container quote-wrap">
          <Quote />
          <blockquote>في ضوء القمر لا نعلّم أبناءنا كيف ينجحون في الامتحان فحسب، بل نعلّمهم كيف يفكرون، ويتعاونون، ويصنعون أثرًا جميلاً في مجتمعهم.</blockquote>
          <p>إدارة مدرسة ضوء القمر</p>
        </div>
      </section>
    </>
  );
}
