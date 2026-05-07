import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { faqs } from "../data/faq";
import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";

const CATEGORIES = [
  { key: "all", label: "All questions" },
  { key: "orders", label: "Orders" },
  { key: "shipping", label: "Shipping" },
  { key: "returns", label: "Returns" },
  { key: "payments", label: "Payments" },
];

const FAQ = () => {
  const location = useLocation();
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const filtered =
    activeCategory === "all"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  const toggle = (i) => setOpenIndex((p) => (p === i ? null : i));

  const seo = buildSEO({ type: "faq" });
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <AppHelmet key={location.pathname} {...seo} schema={faqSchema} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        .faq-root {
          min-height: 100vh;
          background: #07070f;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .faq-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .faq-orb-a {
          width: 700px; height: 700px;
          top: -260px; left: -180px;
          background: radial-gradient(circle at center, rgba(124,58,237,0.14) 0%, transparent 65%);
          filter: blur(60px);
        }
        .faq-orb-b {
          width: 500px; height: 500px;
          top: 30%; right: -160px;
          background: radial-gradient(circle at center, rgba(245,120,70,0.09) 0%, transparent 65%);
          filter: blur(80px);
        }
        .faq-orb-c {
          width: 400px; height: 400px;
          bottom: 0; left: 20%;
          background: radial-gradient(circle at center, rgba(99,102,241,0.07) 0%, transparent 65%);
          filter: blur(90px);
        }

        .faq-grain {
          position: absolute;
          inset: 0;
          opacity: 0.035;
          z-index: 0;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          background-repeat: repeat;
        }

        .faq-inner {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          padding: 100px 28px 88px;
        }

        /* ---- HEADER ---- */
        .faq-eyebrow {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 22px;
          opacity: 0; transform: translateY(14px);
          transition: opacity 0.55s ease, transform 0.55s ease;
        }
        .faq-eyebrow.in { opacity: 1; transform: none; }
        .faq-eyebrow-dash {
          width: 36px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(167,139,250,0.8));
        }
        .faq-eyebrow-label {
          font-size: 10.5px; font-weight: 500;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(167,139,250,0.75);
        }

        .faq-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(52px, 9vw, 84px);
          font-weight: 300;
          line-height: 1.0;
          letter-spacing: -0.02em;
          color: #ede9fe;
          margin: 0 0 8px;
          opacity: 0; transform: translateY(18px);
          transition: opacity 0.65s ease 0.08s, transform 0.65s ease 0.08s;
        }
        .faq-title.in { opacity: 1; transform: none; }
        .faq-title i {
          font-style: italic;
          color: transparent;
          -webkit-text-stroke: 1px rgba(167,139,250,0.55);
        }

        .faq-desc {
          font-size: 15px; font-weight: 300;
          color: rgba(255,255,255,0.32);
          margin: 0 0 52px;
          letter-spacing: 0.015em;
          line-height: 1.65;
          max-width: 480px;
          opacity: 0; transform: translateY(12px);
          transition: opacity 0.55s ease 0.16s, transform 0.55s ease 0.16s;
        }
        .faq-desc.in { opacity: 1; transform: none; }

        /* ---- RULE ---- */
        .faq-rule {
          width: 100%; height: 1px;
          background: linear-gradient(90deg, rgba(167,139,250,0.25), rgba(245,120,70,0.12), transparent);
          margin-bottom: 44px;
          opacity: 0; transition: opacity 0.5s ease 0.2s;
        }
        .faq-rule.in { opacity: 1; }

        /* ---- TABS ---- */
        .faq-tabs {
          display: flex; gap: 6px; flex-wrap: wrap;
          margin-bottom: 44px;
          opacity: 0; transform: translateY(8px);
          transition: opacity 0.45s ease 0.24s, transform 0.45s ease 0.24s;
        }
        .faq-tabs.in { opacity: 1; transform: none; }
        .faq-tab {
          padding: 6px 15px;
          border-radius: 2px;
          font-size: 11.5px; font-weight: 400;
          letter-spacing: 0.05em;
          border: 1px solid rgba(255,255,255,0.07);
          background: transparent;
          color: rgba(255,255,255,0.3);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .faq-tab:hover {
          border-color: rgba(167,139,250,0.3);
          color: rgba(255,255,255,0.65);
        }
        .faq-tab.active {
          border-color: rgba(167,139,250,0.5);
          color: #c4b5fd;
          background: rgba(167,139,250,0.08);
        }

        /* ---- ACCORDION ---- */
        .faq-list { display: flex; flex-direction: column; }

        .faq-item {
          border-bottom: 1px solid rgba(255,255,255,0.055);
          opacity: 0; transform: translateY(10px);
          transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .faq-item:first-child { border-top: 1px solid rgba(255,255,255,0.055); }
        .faq-item.in { opacity: 1; transform: none; }

        .faq-row {
          display: flex; align-items: center; gap: 18px;
          padding: 22px 0;
          cursor: pointer;
          background: transparent; border: none;
          width: 100%; text-align: left;
          transition: padding-left 0.25s ease;
        }
        .faq-row:hover { padding-left: 6px; }

        .faq-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 12px; font-weight: 400;
          letter-spacing: 0.07em;
          color: rgba(167,139,250,0.35);
          min-width: 26px; flex-shrink: 0;
          transition: color 0.2s;
        }
        .faq-item.open .faq-num,
        .faq-row:hover .faq-num { color: rgba(167,139,250,0.85); }

        .faq-q {
          flex: 1;
          font-size: 15.5px; font-weight: 400;
          color: rgba(255,255,255,0.65);
          line-height: 1.5;
          letter-spacing: 0.01em;
          transition: color 0.2s;
        }
        .faq-item.open .faq-q,
        .faq-row:hover .faq-q { color: #f0eeff; }

        .faq-toggle {
          width: 26px; height: 26px; flex-shrink: 0;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.09);
          display: flex; align-items: center; justify-content: center;
          transition: border-color 0.3s, background 0.3s, transform 0.35s ease;
        }
        .faq-item.open .faq-toggle {
          border-color: rgba(167,139,250,0.5);
          background: rgba(167,139,250,0.1);
          transform: rotate(45deg);
        }
        .faq-row:hover .faq-toggle { border-color: rgba(167,139,250,0.3); }
        .faq-toggle svg {
          width: 9px; height: 9px;
          stroke: rgba(255,255,255,0.35);
          transition: stroke 0.2s;
        }
        .faq-item.open .faq-toggle svg { stroke: #a78bfa; }

        .faq-body {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.42s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease;
          opacity: 0;
        }
        .faq-item.open .faq-body { max-height: 360px; opacity: 1; }

        .faq-answer {
          display: flex; gap: 16px;
          padding: 2px 0 24px 44px;
        }
        .faq-answer-accent {
          width: 1.5px; flex-shrink: 0; margin-top: 3px;
          background: linear-gradient(to bottom, rgba(167,139,250,0.6), rgba(167,139,250,0));
          border-radius: 1px;
          min-height: 32px;
        }
        .faq-answer p {
          font-size: 13.5px; font-weight: 300;
          line-height: 1.85;
          color: rgba(255,255,255,0.42);
          margin: 0;
          letter-spacing: 0.01em;
        }

        /* ---- FOOTER ---- */
        .faq-footer-meta {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: 12px;
          opacity: 0; transition: opacity 0.4s ease 0.1s;
        }
        .faq-footer-meta.in { opacity: 1; }
        .faq-count {
          font-size: 11px; font-weight: 300;
          color: rgba(255,255,255,0.18);
          letter-spacing: 0.07em;
        }

        .faq-cta-block {
          margin-top: 72px;
          padding-top: 36px;
          border-top: 1px solid rgba(255,255,255,0.055);
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
          opacity: 0; transform: translateY(10px);
          transition: opacity 0.55s ease 0.45s, transform 0.55s ease 0.45s;
        }
        .faq-cta-block.in { opacity: 1; transform: none; }

        .faq-cta-text p:first-child {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px; font-weight: 300;
          color: rgba(255,255,255,0.65);
          margin: 0 0 3px; line-height: 1.2;
        }
        .faq-cta-text p:last-child {
          font-size: 12.5px; font-weight: 300;
          color: rgba(255,255,255,0.25);
          margin: 0;
        }

        .faq-cta-btn {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 13px 26px;
          border-radius: 2px;
          font-size: 11.5px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          border: 1px solid rgba(167,139,250,0.35);
          color: #c4b5fd;
          background: transparent;
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.25s, color 0.25s, background 0.25s;
          position: relative; overflow: hidden;
        }
        .faq-cta-btn::after {
          content: '→';
          font-size: 13px;
          transition: transform 0.25s ease;
          display: inline-block;
        }
        .faq-cta-btn:hover {
          border-color: rgba(167,139,250,0.65);
          color: #ede9fe;
          background: rgba(167,139,250,0.07);
        }
        .faq-cta-btn:hover::after { transform: translateX(3px); }
      `}</style>

      <div className="faq-root">
        <div className="faq-orb faq-orb-a" />
        <div className="faq-orb faq-orb-b" />
        <div className="faq-orb faq-orb-c" />
        <div className="faq-grain" />

        <div className="faq-inner">
          {/* Eyebrow */}
          <div className={`faq-eyebrow ${mounted ? "in" : ""}`}>
            <div className="faq-eyebrow-dash" />
            <span className="faq-eyebrow-label">Support center</span>
          </div>

          {/* Title */}
          <h1 className={`faq-title ${mounted ? "in" : ""}`}>
            Got <i>questions?</i>
            <br />
            We've got answers.
          </h1>

          <p className={`faq-desc ${mounted ? "in" : ""}`}>
            Everything you need to know about orders, shipping, returns, and
            payments — all in one place.
          </p>

          <div className={`faq-rule ${mounted ? "in" : ""}`} />

          {/* Category tabs */}
          <div className={`faq-tabs ${mounted ? "in" : ""}`}>
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`faq-tab ${activeCategory === c.key ? "active" : ""}`}
                onClick={() => {
                  setActiveCategory(c.key);
                  setOpenIndex(null);
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="faq-list" role="list">
            {filtered.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${openIndex === i ? "open" : ""} ${mounted ? "in" : ""}`}
                style={{ transitionDelay: `${0.3 + i * 0.045}s` }}
                role="listitem"
              >
                <button
                  className="faq-row"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                >
                  <span className="faq-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="faq-q">{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    <svg viewBox="0 0 9 9" fill="none" strokeWidth="1.5">
                      <line x1="4.5" y1="0.5" x2="4.5" y2="8.5" />
                      <line x1="0.5" y1="4.5" x2="8.5" y2="4.5" />
                    </svg>
                  </span>
                </button>

                <div className="faq-body" aria-hidden={openIndex !== i}>
                  <div className="faq-answer">
                    <div className="faq-answer-accent" />
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Count */}
          <div className={`faq-footer-meta ${mounted ? "in" : ""}`}>
            <span className="faq-count">
              {filtered.length} question{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* CTA footer */}
          <div className={`faq-cta-block ${mounted ? "in" : ""}`}>
            <div className="faq-cta-text">
              <p>Still need help?</p>
              <p>Our team typically replies within a few hours</p>
            </div>
            <a href="/contact" className="faq-cta-btn">
              Contact support
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;
