import "./About.css";
import {
  FaAward,
  FaUsers,
  FaBuilding,
  FaShieldAlt,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          {/* <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356df"
            alt="الهندسية للألوميتال"
          /> */}
        </div>

        <div className="about-content">

          <span className="section-tag">
            من نحن
          </span>

          <h2>
            الهندسية للألوميتال
            <br />
            خبرة وجودة وثقة
          </h2>

          <p>
            نحن شركة متخصصة في تصميم وتنفيذ جميع أعمال الألوميتال
            والزجاج والسيكوريت والكلادينج والواجهات الحديثة.
            نمتلك خبرة طويلة في تنفيذ المشروعات السكنية والتجارية
            والإدارية باستخدام أفضل الخامات وأحدث التقنيات لضمان
            الجودة والمتانة والمظهر العصري.
          </p>

          <div className="about-features">

            <div className="feature">
              <FaAward />
              <span>جودة عالية</span>
            </div>

            <div className="feature">
              <FaUsers />
              <span>فريق محترف</span>
            </div>

            <div className="feature">
              <FaBuilding />
              <span>مشروعات متنوعة</span>
            </div>

            <div className="feature">
              <FaShieldAlt />
              <span>ضمان على التنفيذ</span>
            </div>

          </div>

          <div className="about-info">

            <div>
              <h3>15+</h3>
              <span>سنة خبرة</span>
            </div>

            <div>
              <h3>350+</h3>
              <span>مشروع ناجح</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>رضا العملاء</span>
            </div>

          </div>

          <a href="#contact" className="about-btn">
            اطلب عرض سعر
          </a>

        </div>

      </div>
    </section>
  );
}

export default About;