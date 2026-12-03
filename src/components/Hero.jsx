import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowDown } from "lucide-react";
import "./Hero.css";

/*
 * From Uiverse.io by mrhyddenn - https://uiverse.io/mrhyddenn/witty-deer-83
 * MIT License, Copyright (c) mrhyddenn
 */
function NameWave() {
  return (
    <div className="name-wave">
      <span>SEYED</span>
      <span>SEYED</span>
    </div>
  );
}

export default function Hero() {
  const [colorReady, setColorReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setColorReady(true), 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="top">
      <div className={`hero-img ${colorReady ? "color" : ""}`}>
        <img
          src="/images/hero-reservoir.webp"
          alt="نمای هوایی استخر ذخیره آب کشاورزی با پوشش ژئوممبران در غروب"
          fetchPriority="high"
        />
      </div>
      <div className="hero-shade" />

      <div className="hero-copy">
        <small className="kicker">اجرای تخصصی استخرهای ذخیره آب</small>
        <h1>
          استخرسازان و
          <br />
          <em>عایق‌کاران </em>
        </h1>
        <div className="name-line">
          <NameWave />
          
        </div>
        <a className="hero-cta" href="#contact">
          ارتباط و دریافت مشاوره <ArrowLeft />
        </a>
      </div>

      <div className="hero-foot">
        راهکارهای مهندسی آب و زیرساخت کشاورزی
      </div>
      <a className="scroll" href="#about" aria-label="درباره ما">
        <ArrowDown />
      </a>
    </section>
  );
}
