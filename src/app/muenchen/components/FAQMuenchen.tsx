"use client";
import { useState, useRef } from "react";
import styles from "./FAQMuenchen.module.css";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqs = [
  {
    question: "Was kostet eine Website in München?",
    answer:
      "Die Kosten hängen vom Umfang und den gewünschten Funktionen ab. Ein einfacher One-Pager startet bei etwa 1.500–3.000 €. Für umfangreiche Unternehmenswebsites oder Shops erstellen wir individuelle, transparente Angebote.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M12 8v8M9.5 10.5C9.5 9.1 10.6 8 12 8s2.5 1.1 2.5 2.5S13.4 13 12 13"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    question: "Wie lange dauert die Umsetzung einer Website?",
    answer:
      "In der Regel dauert die Umsetzung zwischen 2 und 6 Wochen – abhängig vom Projektumfang und der Bereitstellung der Inhalte. Kleine Projekte können oft innerhalb weniger Tage online gehen.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M12 7v5l3 2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    question: "Bietet ihr lokale SEO für München an?",
    answer:
      "Ja – wir optimieren Websites speziell für lokale Suchanfragen in München. Dazu gehören technische SEO, OnPage-Optimierung, Google Business-Profil und Content-Strategie mit regionalen Keywords.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M9 12l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    question: "Kann ich meine Website später erweitern?",
    answer:
      "Absolut. Wir entwickeln skalierbare Websites auf Basis von Next.js und modularen Komponenten, sodass neue Seiten, Sprachen oder Funktionen jederzeit problemlos ergänzt werden können.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="11"
          width="18"
          height="4"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <rect
          x="11"
          y="3"
          width="4"
          height="18"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    question: "Wie läuft die Zusammenarbeit ab?",
    answer:
      "Wir starten mit einem kostenlosen Erstgespräch, um deine Ziele zu verstehen. Anschließend erhältst du Design- und Entwicklungs-Updates in jeder Phase – per E-Mail, Telefon oder Video-Call.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <rect
          x="4"
          y="5"
          width="16"
          height="14"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M4 8l8 5 8-5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    question: "Betreut ihr auch bestehende Websites aus München?",
    answer:
      "Ja, wir übernehmen Wartung, technische Optimierung und SEO-Verbesserungen für bestehende Websites – auch wenn sie nicht von uns erstellt wurden.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <rect
          x="4"
          y="6"
          width="16"
          height="3"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <rect
          x="4"
          y="11"
          width="16"
          height="3"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <rect
          x="4"
          y="16"
          width="16"
          height="3"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
];

export default function FAQMuenchen() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <motion.section
      ref={ref}
      className={styles.faqSection}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.container}>
        <div className={styles.faqGrid}>
          {/* LEFT */}
          <motion.div
            className={styles.left}
            initial={{ x: -40, opacity: 0 }}
            animate={
              isInView
                ? { x: 0, opacity: 1, transition: { duration: 0.5 } }
                : {}
            }
          >
            <div className={styles.headerContent}>
              <h2 className={styles.sectionTitle}>
                Häufige Fragen <span>für München</span>
              </h2>
              <p className={styles.sectionDesc}>
                Alles rund um Preise, Ablauf und lokale SEO-Strategien in
                München.
              </p>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className={styles.right}
            initial={{ x: 40, opacity: 0 }}
            animate={
              isInView
                ? {
                    x: 0,
                    opacity: 1,
                    transition: { duration: 0.5, delay: 0.1 },
                  }
                : {}
            }
          >
            <div className={styles.accordionContainer}>
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className={styles.accordionItem}
                  initial={{ y: 20, opacity: 0 }}
                  animate={
                    isInView
                      ? {
                          y: 0,
                          opacity: 1,
                          transition: {
                            delay: 0.2 + index * 0.06,
                            duration: 0.45,
                          },
                        }
                      : {}
                  }
                >
                  <button
                    className={`${styles.accordionButton} ${
                      activeIndex === index ? styles.active : ""
                    }`}
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={activeIndex === index}
                    aria-controls={`faq-content-${index}`}
                  >
                    <div className={styles.accordionHeader}>
                      <div className={styles.icon}>{faq.icon}</div>
                      <h3 className={styles.title}>{faq.question}</h3>
                    </div>
                    <svg
                      className={styles.accordionIcon}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d={
                          activeIndex === index
                            ? "M18 15l-6-6-6 6"
                            : "M6 9l6 6 6-6"
                        }
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        id={`faq-content-${index}`}
                        className={styles.accordionContent}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className={styles.accordionAnswer}>
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
