import "./Footer.css";
import {
  FaFacebookF,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* نبذة عن الشركة */}
        <div className="footer-box">
          <h2>الهندسية للألوميتال</h2>

          <p>
            متخصصون في تصميم وتنفيذ جميع أعمال الألوميتال والزجاج
            والسيكوريت والواجهات الحديثة بأعلى جودة وأفضل الأسعار.
          </p>
        </div>

        {/* روابط سريعة */}
        <div className="footer-box">
          <h3>روابط سريعة</h3>

          <ul>
            <li><a href="#home">الرئيسية</a></li>
            <li><a href="#about">من نحن</a></li>
            <li><a href="#services">الخدمات</a></li>
            <li><a href="#gallery">أعمالنا</a></li>
            <li><a href="#contact">تواصل معنا</a></li>
          </ul>
        </div>

        {/* بيانات التواصل */}
        <div className="footer-box">
          <h3>تواصل معنا</h3>

          <p>
            <FaPhoneAlt />
            <a href="tel:01006685597">
              01006685597
            </a>
          </p>

          <p>
            <FaPhoneAlt />
            <a href="tel:01090213216">
              01090213216
            </a>
          </p>

          <p>
            <FaEnvelope />
            <a href="mailto:in_dark5@yahoo.com">
              in_dark5@yahoo.com
            </a>
          </p>

          <p>
            <FaWhatsapp />
            <a
              href="https://wa.me/201006685597"
              target="_blank"
              rel="noopener noreferrer"
            >
              راسلنا على واتساب
            </a>
          </p>

          <p>
            <FaMapMarkerAlt />
            <a
              href="https://maps.app.goo.gl/bVmFgYLJHWCJsZLx8"
              target="_blank"
              rel="noopener noreferrer"
            >
              الأردنية - العاشر من رمضان - الشرقية
            </a>
          </p>

        </div>

      </div>

      {/* أيقونات التواصل */}
      <div className="socials">

        <a
          href="https://www.facebook.com/araqpage/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>

        <a
          href="https://wa.me/201006685597"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>

      </div>

      <div className="copyright">
  <p>© 2026 جميع الحقوق محفوظة | الهندسية للألوميتال</p>

  <p className="developer">
    تطوير تقني بواسطة{" "}
    <a
      href="https://github.com/amrgabr863-max"
      target="_blank"
      rel="noopener noreferrer"
    >
      عمرو تك
    </a>
  </p>
</div>
    </footer>
  );
}

export default Footer;