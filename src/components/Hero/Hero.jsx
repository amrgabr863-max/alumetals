import "./Hero.css";
import hero from "../../assets/hero.png";

function Hero() {
  return (
    <section className="hero" id="home">

      <img src={hero} alt="الهندسية للألوميتال" className="hero-image" />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-small">
          ⭐ خبرة أكثر من 15 عاماً
        </span>

        <h1>
          الهندسية للألوميتال
          <br />
          واجهات عصرية... جودة تدوم
        </h1>

        <p>
          متخصصون في تنفيذ واجهات الألوميتال، الشبابيك، الأبواب،
          المطابخ، الكلادينج، والزجاج السيكوريت بأعلى معايير الجودة
          والاحترافية وبأفضل الخامات.
        </p>

        <div className="hero-buttons">

          <a href="#gallery" className="btn btn-main">
            معرض أعمالنا
          </a>

          <a href="#contact" className="btn btn-outline">
            اطلب عرض سعر
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;