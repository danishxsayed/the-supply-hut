"use client";

import React from "react";
import Image from "next/image";
import "./Services.css";

interface WhyChooseCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface DeliveryStep {
  number: string;
  title: string;
  description: string;
  image: string;
}

export default function Services() {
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

  const whyChooseUs: WhyChooseCard[] = [
    {
      title: "End-to-End Sourcing",
      description: "From product idea to delivery.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-svg">
          <polyline points="21 8 21 21 3 21 3 8"></polyline>
          <rect x="1" y="3" width="22" height="5"></rect>
          <line x1="10" y1="12" x2="14" y2="12"></line>
        </svg>
      )
    },
    {
      title: "Supplier Verification",
      description: "We work only with trusted and reliable factories.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-svg">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
          <path d="M9 14l2 2 4-4"></path>
        </svg>
      )
    },
    {
      title: "Quality Assurance",
      description: "Inspections to ensure product quality.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-svg">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="M9 11l2 2 4-4"></path>
        </svg>
      )
    },
    {
      title: "Price Negotiation",
      description: "Competitive pricing for better margins.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-svg">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 8a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2"></path>
          <line x1="9" y1="12" x2="13" y2="12"></line>
          <line x1="9" y1="10" x2="13" y2="10"></line>
        </svg>
      )
    },
    {
      title: "Shipping Support",
      description: "Air, sea or express shipping – we manage it all.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-svg">
          <path d="M2 17h20"></path>
          <path d="M10 17V9H4v8z"></path>
          <path d="M16 17V7h-6v10z"></path>
          <path d="M22 17v-4h-6v4z"></path>
        </svg>
      )
    },
    {
      title: "Delivery Across the UK",
      description: "Fast and secure delivery across the UK.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="wc-svg">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      )
    }
  ];

  const deliverySteps: DeliveryStep[] = [
    {
      number: "01",
      title: "Manufacturing in China",
      description: "We partner with trusted manufacturers to ensure quality and reliability.",
      image: "/manufacturing_china.png"
    },
    {
      number: "02",
      title: "Quality Inspection",
      description: "We conduct quality inspections before shipment to ensure products meet your standards.",
      image: "/quality_inspection.png"
    },
    {
      number: "03",
      title: "Shipping",
      description: "We arrange safe and reliable shipping by air, sea or express to the UK.",
      image: "/shipping.png"
    },
    {
      number: "04",
      title: "Customs and Logistic",
      description: "We handle the custom clearance and logistic smooth process.",
      image: "/customs_logistics.png"
    },
    {
      number: "05",
      title: "Delivered to Your Address",
      description: "Your products delivered safely to your door, anywhere in the UK.",
      image: "/delivered_uk.png"
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        
        {/* Subsection 1: Why Choose Us */}
        <div className="why-choose-layout">
          
          <div className="why-choose-left-text">
            <h2 className="section-title">Why Choose The Supply Hut?</h2>
            <p className="section-desc">
              One trusted sourcing partner for every stage of your supply chain. From finding the right manufacturers to delivering your products across the UK, we handle the process from start to finish.
            </p>
            <a href="#sourcing-request" className="btn btn-wc-explore" onClick={handleScrollToForm}>
              <span>Explore Our Services</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="wc-btn-arrow">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>

          <div className="why-choose-cards-grid">
            {whyChooseUs.map((card, idx) => (
              <div key={idx} className="why-choose-card-item">
                <div className="why-choose-icon-wrapper">
                  {card.icon}
                </div>
                <div className="why-choose-card-info">
                  <h3 className="why-choose-card-title">{card.title}</h3>
                  <p className="why-choose-card-desc">{card.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Subsection 2: How We Deliver */}
        <div id="how-it-works" className="how-it-works-layout">
          
          <div className="how-it-works-header text-center">
            <h2 className="section-title">How We Deliver Your Products</h2>
            <p className="section-desc max-w-600">
              Complete sourcing process, procurement and managed by experienced team.
            </p>
          </div>

          <div className="delivery-steps-workflow">
            {deliverySteps.map((step, idx) => (
              <React.Fragment key={idx}>
                {/* Step Card */}
                <div className="delivery-step-card">
                  
                  {/* Image Container with Badge */}
                  <div className="delivery-image-container">
                    <Image 
                      src={step.image} 
                      alt={step.title}
                      fill
                      sizes="(max-width: 480px) 100vw, 250px"
                      className="delivery-step-img"
                    />
                    <div className="delivery-step-badge">
                      {step.number}
                    </div>
                  </div>

                  {/* Step Info */}
                  <div className="delivery-step-info">
                    <h3 className="delivery-step-title">{step.title}</h3>
                    <p className="delivery-step-desc">{step.description}</p>
                  </div>

                </div>

                {/* Arrow Connector (except last step) */}
                {idx < deliverySteps.length - 1 && (
                  <div className="delivery-connector-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="connector-svg">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Bottom Journey Banner */}
          <div className="delivery-journey-banner">
            <div className="journey-banner-content">
              <div className="journey-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="journey-check-svg">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="journey-banner-text">
                From trusted manufacturers to your UK address—we handle <span className="highlight-text-gold">the complete journey.</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
