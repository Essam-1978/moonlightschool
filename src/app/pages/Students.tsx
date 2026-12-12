import { Award, GraduationCap, Star } from "lucide-react";

export default function Students() {
  return (
    <>
      <section className="page-hero students-hero"><div className="container"><span>نفخر بهم</span><h1>طلبتنا المتفوقون</h1><p>نماذج مضيئة أثبتت أن الاجتهاد والطموح هما بداية كل نجاح.</p></div></section>
      <section className="section">
        <div className="container">
          <div className="achievement-strip">
            <div><Award /><strong>96%</strong><span>نسبة النجاح</span></div>
            <div><GraduationCap /><strong>120+</strong><span>طالب متفوق</span></div>
            <div><Star /><strong>28</strong><span>تكريمًا هذا العام</span></div>
          </div>
          <div className="student-grid full-grid">
            {Array.from({ length: 12 }, (_, i) => (
              <article className="student-card" key={i}>
                <div className="student-photo"><img src="/images/st1.jpg" alt="الطالب علي محمد علي" /><span><GraduationCap /></span></div>
                <h3>علي محمد علي</h3><p>{i % 2 ? "الصف الخامس الابتدائي" : "الصف السادس الابتدائي"}</p><strong>معدل {98 - (i % 3)}.6%</strong>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
