import "./Services.css";
import {
  FaBuilding,
  FaDoorOpen,
  FaWindowMaximize,
  FaTools,
  FaUtensils,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaBuilding />,
      title: "واجهات الألوميتال",
      desc: "تصميم وتنفيذ واجهات حديثة للمباني التجارية والسكنية بأفضل الخامات وأحدث التصميمات."
    },
    {
      icon: <FaDoorOpen />,
      title: "الأبواب",
      desc: "تصميم وتصنيع أبواب ألوميتال عصرية بمختلف المقاسات والألوان."
    },
    {
      icon: <FaWindowMaximize />,
      title: "الشبابيك",
      desc: "شبابيك ألوميتال عازلة للصوت والحرارة بتصميمات أنيقة وعملية."
    },
    {
      icon: <FaUtensils />,
      title: "مطابخ مودرن",
      desc: "تصميم وتنفيذ مطابخ ألوميتال مودرن بأذواق عالمية، تجمع بين الأناقة والجودة وسهولة الاستخدام."
    },
    {
      icon: <FaTools />,
      title: "الصيانة",
      desc: "صيانة وإصلاح جميع أعمال الألوميتال والزجاج واستبدال القطع التالفة بأعلى جودة."
    }
  ];

  return (
    <section className="services" id="services">

      <div className="section-title">
        <span>خدماتنا</span>
        <h2>أفضل الحلول لجميع أعمال الألوميتال</h2>
      </div>

      <div className="services-grid">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>

            <a href="#contact" className="service-btn">
              اطلب الخدمة
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;