import React from "react";
import { ShieldCheck, BadgeCheck, Droplets } from "lucide-react";
import RevealImage from "./RevealImage.jsx";
import "./About.css";

export default function About() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-photo">
        <RevealImage
          src="/images/agricultural-landscape.webp"
          alt="چشم‌انداز زمین‌های کشاورزی و استخر ذخیره آب در غروب"
        />
        <div className="years">
          <b>۱۳</b>
          <span>
            سال سابقه
            <br />
            فعالیت
          </span>
        </div>
      </div>

      <div className="about-text">
        <small className="eyebrow">درباره مجموعه</small>
        <h2 id="about-title">
          مهندسی آب و
          <br />
          <em>زیرساخت‌های کشاورزی</em>
        </h2>
        <h3>ذخیره‌سازی هوشمند آب، برای آینده‌ای پایدار</h3>
        <p>
          طراحی و اجرای استخرهای ذخیره آب با پوشش ژئوممبران؛ از مشاوره تا
          تحویل پروژه.
        </p>

        <div className="features">
          <div>
            <ShieldCheck />
            <span>
              <b>کیفیت بالای محصولات</b>
              <small>انتخاب متریال مناسب پروژه</small>
            </span>
          </div>
          <div>
            <BadgeCheck />
            <span>
              <b>اجرای تخصصی با تضمین</b>
              <small>توجه به جزئیات و کیفیت اجرا</small>
            </span>
          </div>
          <div>
            <Droplets />
            <span>
              <b>آب‌بندی اصولی</b>
              <small>راهکار متناسب با شرایط زمین</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
