import React, { useState } from "react";
import { Phone, Copy, Check, X, ArrowLeft } from "lucide-react";
import "./Contact.css";

const PHONE_NUMBER = "09151535977";

export default function Contact() {
  const [showCard, setShowCard] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyPhoneNumber() {
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER);
    } catch {
      const input = document.createElement("textarea");
      input.value = PHONE_NUMBER;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="wrap contact-inner">
        <div>
          <small className="eyebrow light">ارتباط با ما</small>
          <h2 id="contact-heading">
            برای شروع پروژه‌تان
            <br />
            <em>تماس بگیرید.</em>
          </h2>
          <p>
            برای مشاوره و بررسی نیاز پروژه، مستقیماً با مجموعه سید در
            ارتباط باشید.
          </p>
        </div>

        <button className="contact-open" onClick={() => setShowCard(true)}>
          نمایش اطلاعات تماس <ArrowLeft />
        </button>
      </div>

      {showCard && (
        <div className="modal-bg" onClick={() => setShowCard(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setShowCard(false)}
              aria-label="بستن"
            >
              <X />
            </button>
            <i className="modal-icon"><Phone /></i>
            <small>تماس مستقیم</small>
            <h3 id="contact-title">ارتباط با مجموعه سید</h3>
            <b className="number" dir="ltr">{PHONE_NUMBER}</b>
            <a className="call-btn" href="tel:+989151535977">
              <Phone /> تماس با مجموعه
            </a>
            <button className="copy-btn" onClick={copyPhoneNumber}>
              {copied ? <Check /> : <Copy />}
              {copied ? "شماره کپی شد" : "کپی شماره تلفن"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
