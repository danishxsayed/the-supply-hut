"use client";

import React from "react";
import "./SourcingServiceCheckout.css";

export default function SourcingServiceCheckout() {
  const items = [
    "Dedicated Sourcing Specialist",
    "Manufacturing Search & Shortlisting",
    "Supplier Verification",
    "Product Comparison",
    "Factory Communication",
    "MOQ & Terms Negotiation",
    "Price Negotiation",
    "Sample & Quotation Support",
    "Production Review",
    "Manufacturing Recommendations",
    "End-to-End Supply Chain Support"
  ];

  const handlePayment = () => {
    window.location.href = "https://buy.stripe.com/bJe00jbNmdwzcoI5WV6sw00";
  };

  return (
    <div className="prs-checkout-container">
      
      {/* Premium Service Top Ribbon */}
      <div className="prs-top-ribbon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="ribbon-crown-icon">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
        <span>PREMIUM SERVICE</span>
      </div>

      {/* Main Sourcing Content Wrapper */}
      <div className="prs-main-card">
        
        {/* Title Block */}
        <div className="prs-title-header text-center">
          <h1 className="prs-main-title">Product Sourcing Services (PRS)</h1>
          <div className="gold-accent-line mx-auto"></div>
          <p className="prs-subtitle">Dedicated sourcing support. One-time service.</p>
        </div>

        {/* Content Box with Left list & Right card */}
        <div className="prs-grid-layout">
          
          {/* Left Panel: What's Included */}
          <div className="prs-left-panel">
            <h2 className="prs-panel-title">What's Included</h2>
            <ul className="prs-features-list">
              {items.map((item, idx) => (
                <li key={idx} className="prs-feature-li">
                  <div className="prs-li-circle-icon">
                    {/* Circle icon with shield check or check */}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="prs-li-svg">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="prs-li-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Panel: Sourcing Partner card */}
          <div className="prs-right-panel">
            <div className="partner-card-wrapper">
              
              <div className="partner-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="partner-box-svg">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="9" x2="15" y2="9"></line>
                  <line x1="9" y1="13" x2="15" y2="13"></line>
                  <line x1="9" y1="17" x2="15" y2="17"></line>
                </svg>
              </div>

              <h2 className="partner-title">Your Trusted Sourcing Partner</h2>
              <div className="gold-accent-line mx-auto mb-4"></div>
              
              <p className="partner-desc">
                We handle the sourcing process from start to finish, connecting you with the right manufacturers, negotiating the best terms, and ensuring quality every step of the way.
              </p>

              {/* Inner Pricing Card */}
              <div className="inner-fee-card">
                <span className="fee-label">One-Time Service Fee</span>
                <div className="fee-amount-box">
                  <span className="fee-currency">£</span>
                  <span className="fee-amount">99</span>
                </div>
                <button className="btn btn-fee-checkout" onClick={handlePayment}>
                  <span>Pay Sourcing Fee (£99)</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="fee-btn-arrow">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Navy Trust Highlights Banner */}
        <div className="prs-navy-trust-banner">
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="trust-svg">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span>Secure SSL Payment</span>
          </div>

          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="trust-svg">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <polyline points="9 11 11 13 15 9"></polyline>
            </svg>
            <span>100% Sourcing Guarantee</span>
          </div>

          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="trust-svg">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>Stripe Verification</span>
          </div>
        </div>

      </div>

      {/* 4 Feature Columns */}
      <div className="prs-features-row">
        
        <div className="prs-col-item">
          <div className="prs-col-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prs-col-svg">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
          </div>
          <div className="prs-col-text">
            <h4 className="prs-col-title">Transparent Process</h4>
            <p className="prs-col-desc">Clear communication at every step.</p>
          </div>
        </div>

        <div className="prs-col-item">
          <div className="prs-col-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prs-col-svg">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <polyline points="9 11 11 13 15 9"></polyline>
            </svg>
          </div>
          <div className="prs-col-text">
            <h4 className="prs-col-title">Quality Assurance</h4>
            <p className="prs-col-desc">We work with verified manufacturers only.</p>
          </div>
        </div>

        <div className="prs-col-item">
          <div className="prs-col-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prs-col-svg">
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
              <line x1="12" y1="4" x2="12" y2="20"></line>
              <line x1="2" y1="12" x2="22" y2="12"></line>
            </svg>
          </div>
          <div className="prs-col-text">
            <h4 className="prs-col-title">Best Value</h4>
            <p className="prs-col-desc">We negotiate to get you the best possible price.</p>
          </div>
        </div>

        <div className="prs-col-item">
          <div className="prs-col-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prs-col-svg">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
            </svg>
          </div>
          <div className="prs-col-text">
            <h4 className="prs-col-title">End-to-End Support</h4>
            <p className="prs-col-desc">From sourcing to delivery, we've got you covered.</p>
          </div>
        </div>

      </div>

      {/* Gold/beige bottom-most details card */}
      <div className="prs-details-box">
        <div className="prs-details-grid">
          
          {/* Important Information */}
          <div className="prs-details-col">
            <h4 className="prs-details-title">Important Information</h4>
            <ul className="prs-details-bullets">
              <li>The £99 fee is a one-time service charge for each product sourcing request.</li>
              <li>It covers the sourcing process, supplier communication, quotation, and product comparison services.</li>
              <li>Manufacturing costs, samples, shipping, duties, and taxes are not included.</li>
              <li>If we are unable to source the requested product, the fee will be fully refunded.</li>
            </ul>
          </div>

          {/* Terms & Conditions */}
          <div className="prs-details-col">
            <h4 className="prs-details-title">Terms & Conditions</h4>
            <ul className="prs-details-bullets prs-terms-bullets">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="prs-bullet-check">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>One-time fee applicable per request</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="prs-bullet-check">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Work begins after payment confirmation</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="prs-bullet-check">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Fee is non-transferable and non-refundable once work begins</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="prs-bullet-check">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Refund available if we cannot source the product</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="prs-bullet-check">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Standard terms & conditions apply</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}
