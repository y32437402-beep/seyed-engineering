import React, { useEffect, useState } from "react";
import {
  Droplets,
  Menu,
  Phone,
  X,
  Info,
  MessageCircle,
} from "lucide-react";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <a className="brand" href="#top">
        <i><Droplets /></i>
        <span>
          <b>سید</b>
          <small>استخرسازان و عایق‌کاران</small>
        </span>
      </a>

      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          <Info /> درباره ما
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          <MessageCircle /> تماس با ما
        </a>
      </nav>

      <a className="head-call" href="tel:+989151535977">
        <Phone /> تماس مستقیم
      </a>

      <button
        className="menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="منو"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
