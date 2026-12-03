import React, { useEffect, useRef, useState } from "react";
import "./RevealImage.css";

export default function RevealImage({ src, alt }) {
  const imageRef = useRef(null);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const element = imageRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={imageRef}
      className={`reveal ${clicked ? "clicked" : ""}`}
      onClick={() => setClicked(true)}
      onKeyDown={(event) => event.key === "Enter" && setClicked(true)}
      role="button"
      tabIndex={0}
      aria-label="نمایش تصویر رنگی"
    >
      <img src={src} alt={alt} loading="lazy" />
      <i />
    </div>
  );
}
