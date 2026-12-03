import React from "react";
import { ArrowUpLeft } from "lucide-react";
import RevealImage from "./RevealImage.jsx";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="projects wrap" id="projects">
      <div className="section-head">
        <div>
          <small className="eyebrow">گالری تصاویر</small>
          <h2>
            نگاهی به دنیای <em>پروژه‌های آبی</em>
          </h2>
        </div>
        <p>نمونه‌ای از استخرهای ذخیره آب کشاورزی</p>
      </div>

      <div className="gallery">
        <article className="gallery-card">
          <RevealImage
            src="/images/geomembrane-reservoir.webp"
            alt="استخر ذخیره آب کشاورزی با پوشش ژئوممبران"
          />
          <div className="gallery-label">
            <div>
              <small>ذخیره آب کشاورزی</small>
              <h3>استخر ذخیره آب با پوشش ژئوممبران</h3>
            </div>
            <ArrowUpLeft />
          </div>
        </article>
      </div>
    </section>
  );
}
