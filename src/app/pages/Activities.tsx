import { Camera, HeartPulse, Microscope, Palette, Trophy } from "lucide-react";
import { activities, ActivityCard } from "../components/Shared";

export default function Activities() {
  return (
    <>
      <section className="page-hero activities-hero">
        <div className="container"><span>خارج الصف</span><h1>نشاطاتنا المدرسية</h1><p>لأن المعرفة لا تسكن الكتب وحدها، نصنع تجارب توسّع المدارك وتبني الشخصية.</p></div>
      </section>
      <section className="section">
        <div className="container">
          <div className="category-row">
            {[["ثقافية", Microscope], ["رياضية", Trophy], ["فنية", Palette], ["صحية", HeartPulse], ["مناسبات", Camera]].map(([text, Icon]) => {
              const I = Icon as typeof Camera; return <div key={text as string}><I /><span>{text as string}</span></div>;
            })}
          </div>
          <div className="activities-page-grid">
            {[...activities, ...activities.slice(0, 3)].map((item, i) => <ActivityCard item={item} key={i} />)}
          </div>
        </div>
      </section>
      <section className="wide-photo"><img src="/images/school.jpg" alt="ساحة مدرسة ضوء القمر والطلبة" /><div><h2>مدرسة تنبض بالحياة</h2><p>كل يوم فرصة جديدة للتعلم والاكتشاف وصناعة الذكريات.</p></div></section>
    </>
  );
}
