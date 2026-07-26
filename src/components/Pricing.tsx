"use client";

import React, { useState } from "react";
import "./Pricing.css";

interface AccordionItem {
  title: string;
  content: string;
}

export default function Pricing() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  const terms: AccordionItem[] = [
    {
      title: "Service Scope & Coverage",
      content: "The £99 fee is a one-time Product Sourcing Service fee. This fee allows our sourcing team to begin work on one approved sourcing request. The service includes supplier communication, product sourcing, quotation requests and supplier comparison."
    },
    {
      title: "Pricing, MOQs & Sourcing Realities",
      content: "Product availability, pricing, minimum order quantities (MOQ), production times and product specifications depend entirely on the supplier. The fee covers the time and resources required to carry out product sourcing activities."
    },
    {
      title: "Excluded Costs & Fees",
      content: "Product costs, manufacturing, shipping, customs duties, VAT and delivery charges are separate from this service unless agreed otherwise in writing. Once sourcing work has started, the £99 Product Sourcing Service fee is non-refundable, except where required by applicable law."
    },
    {
      title: "Right of Refusal & Order Rejection",
      content: "The Supply Hut reserves the right to decline sourcing requests that are unsuitable, prohibited or outside the services we provide. By making payment, you confirm that you have read and agree to these Terms & Conditions."
    }
  ];

  // Stripe Payment URL - uses environment variable or defaults to a professional mock checkout page
  const stripePaymentUrl = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_URL || "https://checkout.stripe.com/pay/mock_supply_hut";

  return (
    <section id="pricing" className="pricing section">
      <div className="container">
        <div className="pricing-header text-center mb-6">
          <span className="section-tag">Pricing</span>
          <h2>Simple, Transparent Sourcing</h2>
          <p className="pricing-subtitle">
            No complex commissions, no monthly retainers. Pay a single flat fee to start work on your custom sourcing request.
          </p>
        </div>

        <div className="grid-2 pricing-grid">
          {/* Pricing Card */}
          <div className="pricing-card animate-fade-in">
            <span className="card-badge">Most Popular</span>
            <div className="card-header-price">
              <h3 className="card-title">Product Sourcing Request</h3>
              <div className="price-container">
                <span className="price-currency">£</span>
                <span className="price-amount">99</span>
                <span className="price-frequency">/ one-time</span>
              </div>
              <p className="price-tagline">Single approved sourcing request</p>
            </div>

            <div className="card-body">
              <ul className="features-list">
                <li>
                  <span className="feature-check">✓</span>
                  <span>Personal product manager assignment</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Review of your product requirements</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Search for suitable manufacturers</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Contact suppliers on your behalf</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Request quotations & sample pricing</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Compare product options & specifications</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Negotiate MOQ & factory pricing</span>
                </li>
                <li>
                  <span className="feature-check">✓</span>
                  <span>Full suitability & compliance check</span>
                </li>
              </ul>

              <a 
                href={stripePaymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent w-full mt-4 checkout-btn"
              >
                Start Sourcing Request
              </a>
              <p className="payment-security text-center mt-2">
                🔒 Secure Stripe Payment. Start in 2 minutes.
              </p>
            </div>
          </div>

          {/* FAQ / Terms Accordion */}
          <div id="terms" className="accordion-container">
            <div className="accordion-header mb-3">
              <h3>Product Sourcing Service Terms</h3>
              <p>Please review our terms of service before starting your request.</p>
            </div>
            
            <div className="accordion-list">
              {terms.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={index} className={`accordion-item ${isOpen ? "active" : ""}`}>
                    <button 
                      className="accordion-trigger"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="accordion-title">{item.title}</span>
                      <span className="accordion-icon">{isOpen ? "−" : "+"}</span>
                    </button>
                    <div className="accordion-content" style={{ display: isOpen ? "block" : "none" }}>
                      <p className="accordion-text">{item.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
