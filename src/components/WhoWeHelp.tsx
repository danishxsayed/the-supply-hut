"use client";

import React from "react";
import "./WhoWeHelp.css";

interface ClientCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
}

interface HelpStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function WhoWeHelp() {
  const handleScrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("sourcing-request");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleScrollToCategories = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("categories");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const clients: ClientCard[] = [
    {
      title: "Retail Shops & Independent Stores",
      description: "Stock your shelves with quality products at competitive prices.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      )
    },
    {
      title: "Wholesalers & Importers",
      description: "Bulk sourcing made easy with verified suppliers and quality control.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
        </svg>
      )
    },
    {
      title: "Amazon, eBay & Online Sellers",
      description: "Source winning products with reliable manufacturers and fast delivery.",
      badge: "FBA Support",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <path d="M3 3h18v18H3z"></path>
          <path d="M7 12h10M7 8h10M7 16h10"></path>
        </svg>
      )
    },
    {
      title: "TikTok Shop Sellers",
      description: "Find trending products with dependable supply and fulfilment support.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
        </svg>
      )
    },
    {
      title: "Shopify & E-commerce Owners",
      description: "Grow your online business with trusted sourcing and consistent quality.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
      )
    },
    {
      title: "Startups & Growing Brands",
      description: "Get the right products to launch and scale your brand with confidence.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
      )
    },
    {
      title: "Market Traders",
      description: "Affordable products for everyday sales and seasonal demands.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      )
    },
    {
      title: "Importers & Trading Companies",
      description: "End-to-end sourcing solutions for your import and trading needs.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-client-svg">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      )
    }
  ];

  const helpSteps: HelpStep[] = [
    {
      number: "01",
      title: "Product Sourcing",
      description: "We find the right products and trusted manufacturers for you.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flow-icon-svg">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          <rect x="8" y="8" width="6" height="6"></rect>
        </svg>
      )
    },
    {
      number: "02",
      title: "Supplier Verification",
      description: "We verify factories to ensure reliability and production capacity.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flow-icon-svg">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
          <polyline points="9 11 12 14 22 4"></polyline>
        </svg>
      )
    },
    {
      number: "03",
      title: "Quality Assurance",
      description: "Inspections and quality checks to ensure your products meet standards.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flow-icon-svg">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <polyline points="9 11 11 13 15 9"></polyline>
        </svg>
      )
    },
    {
      number: "04",
      title: "Price & MOQ Negotiation",
      description: "We negotiate the best prices and low MOQs to suit your needs.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flow-icon-svg">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="8.5" cy="7" r="4"></circle>
          <path d="M17 11l2 2 4-4"></path>
        </svg>
      )
    },
    {
      number: "05",
      title: "Shipping & Logistics",
      description: "We manage shipping, documentation and smooth delivery.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flow-icon-svg">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="2" y1="10" x2="22" y2="10"></line>
          <line x1="12" y1="10" x2="12" y2="17"></line>
        </svg>
      )
    },
    {
      number: "06",
      title: "Delivered to You",
      description: "Your products, delivered safely to your door anywhere in the UK.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flow-icon-svg">
          <rect x="1" y="3" width="15" height="13"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      )
    }
  ];

  return (
    <section id="who-we-help" className="who-we-help-section">
      <div className="container">
        
        {/* Subsection 1: Who We Work With */}
        <div className="who-we-work-with-layout">
          
          <div className="who-we-help-header text-center">
            <h2 className="section-title">Who We Work With</h2>
            <p className="section-desc max-w-600">
              We partner with businesses of all sizes, from local shops to online brands. Low MOQs, quality assured, and end-to-end support you can rely on.
            </p>
          </div>

          <div className="clients-cards-grid">
            {clients.map((client, idx) => (
              <div key={idx} className="client-grid-card">
                
                {/* Top Row with Icon & Badge */}
                <div className="client-card-top-row">
                  <div className="client-card-icon-box">
                    {client.icon}
                  </div>
                  {client.badge && (
                    <span className="client-fba-badge">{client.badge}</span>
                  )}
                </div>

                {/* Info block */}
                <div className="client-card-info">
                  <h3 className="client-card-title">{client.title}</h3>
                  <p className="client-card-desc">{client.description}</p>
                </div>

              </div>
            ))}
          </div>

          {/* Sizing Callout Banner */}
          <div className="sizing-callout-banner">
            <div className="sizing-left-text-block">
              <div className="sizing-check-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="sizing-check-svg">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="sizing-callout-text">
                No matter the size of your business, we help you source smarter and grow faster.
              </span>
            </div>
            
            <div className="sizing-banner-buttons">
              <a href="#sourcing-request" className="btn btn-callout-enquiry" onClick={handleScrollToForm}>
                <span>Send an Enquiry</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-arrow-right">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="/Product Catalogue.pdf" download="Product Catalogue.pdf" className="btn btn-callout-catalogue" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-download-icon">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Download Catalogue</span>
              </a>
            </div>
          </div>

        </div>

        {/* Subsection 2: How We Help Your Business Flowchart */}
        <div className="how-we-help-layout">
          
          <div className="how-we-help-header text-center">
            <h2 className="section-title">How We Help Your Business</h2>
            <p className="section-desc max-w-600">
              We handle the hard work, so you can focus on what you do best.
            </p>
          </div>

          {/* Flow steps container */}
          <div className="flow-steps-diagram">
            {helpSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                {/* Step Card Item */}
                <div className="flow-step-card">
                  
                  {/* Step Number Badge */}
                  <div className="flow-step-number-badge">
                    {step.number}
                  </div>

                  {/* Round Icon Box */}
                  <div className="flow-step-circle">
                    {step.icon}
                  </div>

                  {/* Title & Desc */}
                  <div className="flow-step-text">
                    <h3 className="flow-step-title">{step.title}</h3>
                    <p className="flow-step-desc">{step.description}</p>
                  </div>

                </div>

                {/* Arrow Connector between steps */}
                {idx < helpSteps.length - 1 && (
                  <div className="flow-connector-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="flow-arrow-svg">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

        </div>

        {/* Light Gray Bottom Highlights Banner */}
        <div className="gray-highlights-bar">
          
          <div className="hl-bar-item">
            <div className="hl-bar-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hl-bar-svg">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="9" x2="15" y2="9"></line>
                <line x1="9" y1="13" x2="15" y2="13"></line>
                <line x1="9" y1="17" x2="15" y2="17"></line>
              </svg>
            </div>
            <span className="hl-bar-label">Low MOQs</span>
          </div>

          <div className="hl-bar-item">
            <div className="hl-bar-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hl-bar-svg">
                <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
                <line x1="12" y1="4" x2="12" y2="20"></line>
                <line x1="2" y1="12" x2="22" y2="12"></line>
              </svg>
            </div>
            <span className="hl-bar-label">Competitive Prices</span>
          </div>

          <div className="hl-bar-item">
            <div className="hl-bar-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hl-bar-svg">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 11 11 13 15 9"></polyline>
              </svg>
            </div>
            <span className="hl-bar-label">Quality Ensured</span>
          </div>

          <div className="hl-bar-item">
            <div className="hl-bar-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hl-bar-svg">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
              </svg>
            </div>
            <span className="hl-bar-label">End-to-End Support</span>
          </div>

        </div>

      </div>
    </section>
  );
}
