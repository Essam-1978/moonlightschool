import { useState } from "react";
import { CheckCircle2, Clock3, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="page-hero contact-hero"><div className="container"><span>نحن بالقرب منكم</span><h1>تواصل معنا</h1><p>يسعدنا استقبال أسئلتكم وزيارتكم، وفريقنا جاهز لمساعدتكم.</p></div></section>
      <section className="section contact-section">
        <div className="container">
          <div className="contact-cards">
            <div><MapPin /><span><b>موقعنا</b><small>السيدية – الشارع التجاري<br />مقابل قاعة أعزاز</small></span></div>
            <div><Phone /><span><b>اتصل بنا</b><small dir="ltr">0773 262 5728<br />0773 262 5737</small></span></div>
            <div><Clock3 /><span><b>أوقات الدوام</b><small>الأحد – الخميس<br />7:30 ص – 2:00 م</small></span></div>
            <div><Mail /><span><b>البريد الإلكتروني</b><small>info@moonlight-school.iq</small></span></div>
          </div>
          <div className="contact-layout">
            <div className="map-card">
              <iframe title="موقع المدرسة" src="https://www.google.com/maps?q=السيدية بغداد&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="map-label"><MapPin /><span><b>مدرسة ضوء القمر الأهلية</b><small>السيدية، بغداد</small></span></div>
            </div>
            <div className="form-card contact-form-card">
              {sent ? <div className="form-success"><CheckCircle2 /><h2>وصلت رسالتك</h2><p>سنجيبك في أقرب وقت ممكن.</p><button className="btn" onClick={() => setSent(false)}>رسالة جديدة</button></div> : (
                <>
                  <div className="form-heading"><span><b>أرسل لنا رسالة</b><small>سنكون سعداء بالإجابة عن استفسارك</small></span></div>
                  <form className="school-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                    <label>الاسم الكامل<input required placeholder="الاسم" /></label>
                    <label>رقم الهاتف<input required type="tel" dir="ltr" placeholder="07XX XXX XXXX" /></label>
                    <label className="full">البريد الإلكتروني<input type="email" placeholder="name@example.com" /></label>
                    <label className="full">الموضوع<select defaultValue=""><option value="" disabled>اختر موضوع الرسالة</option><option>القبول والتسجيل</option><option>الأقساط الدراسية</option><option>النقل المدرسي</option><option>استفسار عام</option></select></label>
                    <label className="full">رسالتك<textarea required rows={5} placeholder="اكتب رسالتك هنا..." /></label>
                    <button className="btn submit-btn">إرسال الرسالة</button>
                  </form>
                </>
              )}
            </div>
          </div>
          <div className="social-callout"><span>تابع تفاصيل يومنا المدرسي</span><div><a href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook /> فيسبوك</a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram /> إنستغرام</a></div></div>
        </div>
      </section>
    </>
  );
}
