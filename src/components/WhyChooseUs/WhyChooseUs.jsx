import "./WhyChooseUs.css";
import {
  FaAward,
  FaUserTie,
  FaTools,
  FaClock,
  FaShieldAlt,
  FaHandshake,
} from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaAward />,
      title: "جودة عالية",
      text: "نستخدم أفضل خامات الألوميتال والزجاج لضمان الجودة والمتانة."
    },
    {
      icon: <FaUserTie />,
      title: "فريق محترف",
      text: "فنيون ومهندسون بخبرة كبيرة في تنفيذ جميع المشروعات."
    },
    {
      icon: <FaTools />,
      title: "تنفيذ احترافي",
      text: "أحدث المعدات وأفضل طرق التركيب للحصول على أفضل النتائج."
    },
    {
      icon: <FaClock />,
      title: "الالتزام بالمواعيد",
      text: "نسلم جميع المشروعات في الوقت المحدد دون تأخير."
    },
    {
      icon: <FaShieldAlt />,
      title: "ضمان على الأعمال",
      text: "نقدم ضماناً حقيقياً على جميع أعمال الألوميتال والزجاج."
    },
    {
      icon: <FaHandshake />,
      title: "أسعار تنافسية",
      text: "أفضل جودة بأفضل سعر مع خدمة ما بعد البيع."
    }
  ];

  return (
    <section className="why" id="why">

      <div className="section-title">
        <span>لماذا نحن؟</span>
        <h2>لماذا يختارنا عملاؤنا؟</h2>
        <p>
          لأننا نجمع بين الجودة والاحترافية والالتزام لنقدم أفضل حلول
          الألوميتال والزجاج لجميع المشاريع السكنية والتجارية.
        </p>
      </div>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default WhyChooseUs;