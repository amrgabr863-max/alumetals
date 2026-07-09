import "./Services.css";
import { FaBuilding, FaDoorOpen, FaWindowMaximize, FaTools } from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaBuilding />,
      title: "واجهات الألوميتال",
      desc: "تصميم وتنفيذ واجهات حديثة للمباني التجارية والسكنية."
    },
    {
      icon: <FaDoorOpen />,
      title: "الأبواب",
      desc: "أبواب ألوميتال قوية وعصرية بجميع المقاسات."
    },
    {
      icon: <FaWindowMaximize />,
      title: "الشبابيك",
      desc: "شبابيك عازلة للصوت والحرارة بأفضل الخامات."
    },
    {
      icon: <FaTools />,
      title: "الصيانة",
      desc: "صيانة وإصلاح جميع أعمال الألوميتال والزجاج."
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
          
            <div className="service-card" key={index} data-aos="zoom-in">
            <div className="service-icon">{service.icon}</div>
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