
import React, { useEffect, useRef, useState } from "react";
import "./WaterDrops.css";

export default function WaterDrops() {
  const [drop, setDrop] = useState(null);
  const lastScroll = useRef(0);
  const dropId = useRef(0);

  useEffect(() => {
    let timeout;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (Math.abs(currentScroll - lastScroll.current) < 35) {
        return;
      }

      lastScroll.current = currentScroll;

      const id = ++dropId.current;

      setDrop({
        id,
        left: `${12 + Math.random() * 76}%`,
        size: 0.8 + Math.random() * 0.5,
      });

      clearTimeout(timeout);

      timeout = setTimeout(() => {
        setDrop(null);
      }, 750);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  if (!drop) return null;

  return (
    <div className="water-drops">
      <span
        key={drop.id}
        className="water-drop"
        style={{
          left: drop.left,
          "--drop-scale": drop.size,
        }}
      />
    </div>
  );
}
