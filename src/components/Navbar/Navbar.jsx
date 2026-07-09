import "./Navbar.css";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "navbar active" : "navbar"}>
      <div className="logo">
        ALUMETAL
        <span> للألوميتال والزجاج</span>
      </div>

      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li><a href="#hero">الرئيسية</a></li>
        <li><a href="#about">من نحن</a></li>
        <li><a href="#services">الخدمات</a></li>
        <li><a href="#gallery">أعمالنا</a></li>
        <li><a href="#contact">تواصل معنا</a></li>
      </ul>

      <a className="quote-btn" href="#contact">
        اطلب عرض سعر
      </a>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </header>
  );
}

export default Navbar;