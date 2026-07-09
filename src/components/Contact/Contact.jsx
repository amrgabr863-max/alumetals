import "./Contact.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-title">
        <h2>تواصل معنا</h2>
        <p>يسعدنا الرد على جميع استفساراتكم وطلباتكم.</p>
      </div>

      <div className="contact-container">

        {/* معلومات التواصل */}
        <div className="contact-info">

          <div className="info-box">
            <FaPhoneAlt className="icon" />

            <div>
              <h3>الهاتف</h3>

              <p>
                <a href="tel:01006685597">
                  01006685597
                </a>
              </p>

              <p>
                <a href="tel:01090213216">
                  01090213216
                </a>
              </p>
            </div>
          </div>

          <div className="info-box">
            <FaEnvelope className="icon" />

            <div>
              <h3>البريد الإلكتروني</h3>

              <p>
                info@alumetal.com
              </p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt className="icon" />

            <div>
              <h3>العنوان</h3>

              <p>
                القاهرة - مصر
              </p>
            </div>
          </div>

        </div>

        {/* نموذج التواصل */}
        <form className="contact-form">

          <input
            type="text"
            placeholder="الاسم بالكامل"
          />

          <input
            type="email"
            placeholder="البريد الإلكتروني"
          />

          <input
            type="tel"
            placeholder="رقم الهاتف"
          />

          <textarea
            placeholder="اكتب رسالتك..."
            rows="6"
          ></textarea>

          <button type="submit">
            إرسال الرسالة
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;