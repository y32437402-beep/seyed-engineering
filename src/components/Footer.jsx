import React from "react";
import { Droplets, Phone } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <a href="#top" className="footer-brand">
          <Droplets />
          <span>
            <b>مهندس سید</b>
            <small>استخرسازان و عایق‌کاران سید</small>
          </span>
        </a>
        <p>
          طراحی و اجرای استخرهای ذخیره آب کشاورزی با پوشش ژئوممبران
        </p>
        <a href="tel:+989151535977" dir="ltr">
          <Phone /> 09151535977
        </a>
      </div>
      <div className="copyright">
        © تمامی حقوق این وب‌سایت محفوظ است.
      </div>
    </footer>
  );
}
