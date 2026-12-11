import React from "react";
import { DraftingCompass, HardHat, Waves } from "lucide-react";
import "./Services.css";

const services = [
  {
    Icon: DraftingCompass,
    title: "مشاوره و طراحی",
    description:
      "بررسی شرایط زمین، نیاز پروژه و انتخاب راهکار مناسب برای ذخیره آب.",
  },
  {
    Icon: HardHat,
    title: "زیرسازی و اجرا",
    description:
      "آماده‌سازی اصولی بستر و اجرای مرحله‌به‌مرحله با دقت مهندسی.",
  },
  {
    Icon: Waves,
    title: "نصب ژئوممبران",
    description:
      "اجرای پوشش آب‌بند و توجه به جزئیات اتصال و کیفیت نهایی.",
  },
];

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <small className="eyebrow">خدمات ما</small>
            <h2 id="services-title">
              راهکارهایی برای <em>ذخیره مطمئن آب</em>
            </h2>
          </div>
          <p>از بررسی اولیه تا اجرای نهایی، در کنار پروژه شما هستیم.</p>
        </div>

        <div className="service-grid">
          {services.map(({ Icon, title, description }, index) => (
            <article className="service-card" key={title}>
              <small>0{index + 1}</small>
              <i><Icon /></i>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
