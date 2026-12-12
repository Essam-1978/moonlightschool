import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router";

export const activities = [
  { title: "صحة الطالب", text: "زيارة فرقة من الصحة لإبداء الإرشادات وإجراءات الوقاية من المستوصف الصحي.", image: "/images/news1.jpg", date: "12 تشرين الثاني" },
  { title: "يوم المعلم", text: "احتفاء طلبتنا بكادرهم التعليمي وتقديرهم للرسالة السامية التي يقدمونها كل يوم.", image: "/images/smart1.jpg", date: "5 تشرين الأول" },
  { title: "بازار المحبة", text: "نشاط اجتماعي ممتع يعزز روح التعاون والمشاركة والمبادرة بين طلبتنا الصغار.", image: "/images/33.jpg", date: "20 كانون الأول" },
  { title: "درس الحروف", text: "أساليب تفاعلية حديثة تجعل تعلم اللغة العربية تجربة محببة وراسخة.", image: "/images/44.jpg", date: "8 كانون الثاني" },
  { title: "تحية العلم", text: "نغرس حب الوطن والانتماء من خلال فعاليات صباحية تربوية هادفة.", image: "/images/school.jpg", date: "كل يوم أحد" },
];

export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ActivityCard({ item }: { item: typeof activities[number] }) {
  return (
    <article className="activity-card">
      <div className="activity-image"><img src={item.image} alt={item.title} /><span><CalendarDays size={14} /> {item.date}</span></div>
      <div className="activity-body">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <Link to="/activities">التفاصيل <ArrowLeft size={17} /></Link>
      </div>
    </article>
  );
}
