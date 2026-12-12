import { useState } from "react";
import QRCode from "react-qr-code";
import { CheckCircle2, ClipboardList, Info, QrCode } from "lucide-react";

export default function Apply() {
  const [sent, setSent] = useState(false);
  const applyUrl = typeof window !== "undefined" ? `${window.location.origin}/apply` : "/apply";
  return (
    <>
      <section className="page-hero apply-hero"><div className="container"><span>بوابة القبول</span><h1>سجّل طفلك معنا</h1><p>خطوة بسيطة اليوم، بداية لمستقبل مليء بالمعرفة والفرص.</p></div></section>
      <section className="section apply-section">
        <div className="container apply-layout">
          <div className="form-card">
            <div className="form-heading"><div><ClipboardList /></div><span><b>استمارة التقديم</b><small>يرجى ملء المعلومات بدقة وسنتواصل معكم قريبًا</small></span></div>
            {sent ? (
              <div className="form-success"><CheckCircle2 /><h2>تم استلام طلبكم بنجاح</h2><p>شكرًا لاختياركم مدرسة ضوء القمر. سيتواصل معكم فريق القبول قريبًا.</p><button className="btn" onClick={() => setSent(false)}>إرسال طلب آخر</button></div>
            ) : (
              <form className="school-form" onSubmit={(e) => { e.preventDefault(); setSent(true); window.scrollTo({ top: 320, behavior: "smooth" }); }}>
                <label className="full">الاسم الكامل<input name="fullName" placeholder="اسم الطالب الرباعي" required /></label>
                <label>المواليد<input type="date" name="birthDate" required /></label>
                <label>الجنس<select name="gender" required defaultValue=""><option value="" disabled>اختر</option><option>ذكر</option><option>أنثى</option></select></label>
                <label className="full">العنوان<input name="address" placeholder="المنطقة، المحلة، الزقاق، الدار" required /></label>
                <label>المرحلة الدراسية<select name="grade" required defaultValue=""><option value="" disabled>اختر المرحلة</option><option>رياض الأطفال</option><option>الأول الابتدائي</option><option>الثاني الابتدائي</option><option>الثالث الابتدائي</option><option>الرابع الابتدائي</option><option>الخامس الابتدائي</option><option>السادس الابتدائي</option></select></label>
                <label>المدرسة السابقة<input name="previousSchool" placeholder="اسم المدرسة إن وجدت" /></label>
                <label>اسم ولي الأمر<input name="guardian" required /></label>
                <label>رقم الهاتف<input name="phone" type="tel" dir="ltr" placeholder="07XX XXX XXXX" required /></label>
                <fieldset className="full"><legend>هل لديك وسيلة نقل؟</legend><label><input type="radio" name="transport" value="yes" required /> نعم</label><label><input type="radio" name="transport" value="no" /> لا</label></fieldset>
                <label className="full">معلومات إضافية<textarea name="notes" rows={4} placeholder="الحالة الصحية، ملاحظات أو احتياجات خاصة..." /></label>
                <label className="check full"><input type="checkbox" required /> أقرّ بصحة المعلومات الواردة أعلاه وأوافق على التواصل معي.</label>
                <button className="btn submit-btn" type="submit">إرسال طلب التقديم</button>
              </form>
            )}
          </div>
          <aside className="apply-aside">
            <div className="qr-card"><div className="qr-title"><QrCode /><span><b>شارك رابط التقديم</b><small>امسح الرمز بالكاميرا</small></span></div><div className="qr-box"><QRCode value={applyUrl} size={168} fgColor="#087f84" /></div><p>يمكنك حفظ الرمز أو مشاركته للوصول المباشر إلى استمارة القبول.</p></div>
            <div className="info-card"><Info /><div><h3>ما بعد التقديم</h3><ol><li>مراجعة بيانات الطالب</li><li>الاتصال بولي الأمر</li><li>تحديد موعد المقابلة</li><li>استكمال المستمسكات</li></ol></div></div>
          </aside>
        </div>
      </section>
    </>
  );
}
