import { ChevronDown } from "lucide-react";

import { useState } from "react";
import { useLocation } from "react-router-dom";

import { faqs } from "../data/faq";
import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";

const FAQ = () => {
  const location = useLocation();

  const [openIndex, setOpenIndex] = useState(null);

  // ===============
  // Toggle FAQ item
  // ===============
  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // =============
  // SEO & OG tags
  // =============
  const seo = buildSEO({
    type: "faq",
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet key={location.pathname} {...seo} schema={faqSchema} />

      {/* <AppHelmet
        title="FAQs | Deep Store"
        description="Find answers about orders, shipping, returns and payments."
        path={location.pathname}
        schema={faqSchema}
      /> */}

      {/* ===== Page Content ===== */}
      <div className="min-h-screen bg-gradient-to-b from-[#301469] to-black py-20">
        <div className="max-w-3xl mx-auto px-4 py-8 md:py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <p class="px-6 py-2 rounded-full text-sm border border-[#54487B] bg-gradient-to-r from-[#A992F2] to-[#DFAB9B] bg-clip-text text-transparent">
                Community & Support
              </p>
            </div>

            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#A992F2] to-[#DFAB9B] bg-clip-text text-transparent">
              Frequently Asked Questions
            </h1>

            <p className="text-xl text-white">
              Find answers to common questions
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-secondary rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-primary/10 transition-colors"
                >
                  <h3 className="font-semibold text-foreground">
                    {faq.question}
                  </h3>

                  <ChevronDown
                    className={`${
                      openIndex === index ? "rotate-180" : ""
                    } transition-all duration-500 ease-in-out`}
                  />
                </button>

                <div className="px-6">
                  <p
                    className={`text-muted-foreground transition-all duration-500 ease-in-out ${
                      openIndex === index
                        ? "opacity-100 max-h-[300px] translate-y-0 p-4"
                        : "opacity-0 max-h-0 -translate-y-2"
                    }`}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;

/* import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState({});

  const faqs = [
    {
      question: 'How do I place an order?',
      answer: 'Simply browse our products, add items to your cart, and proceed to checkout. Follow the prompts to complete your order.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and other secure payment methods.'
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 3-5 business days. Express shipping options are available at checkout.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items. Items must be in original condition with tags attached.'
    }
  ];

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">Find answers to common questions</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-secondary rounded-xl overflow-hidden">
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-primary/10 transition-colors"
              >
                <h3 className="font-semibold text-foreground">{faq.question}</h3>
                {openItems[index] ? (
                  <ChevronUp className="w-5 h-5 text-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-foreground" />
                )}
              </button>
              {openItems[index] && (
                <div className="px-6 pb-4">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ; */
