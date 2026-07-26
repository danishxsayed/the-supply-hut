"use client";

import React from "react";
import Image from "next/image";
import "./Hero.css";

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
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

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container-layout">
        
        {/* Main Content Area */}
        <div className="hero-main-grid">
          
          {/* Left Text Content */}
          <div className="hero-text-block animate-fade-in">
            <h1 className="hero-title">
              Find the Right Product.<br />
              <span className="accent-text">Source Smarter.</span>
            </h1>
            <div className="gold-accent-line"></div>
            
            <p className="hero-paragraph">
              Helping businesses source quality consumer products from trusted manufacturing partners in China, with complete end-to-end procurement, quality control, shipping and delivery.
            </p>
            
            <div className="hero-button-group">
              <a 
                href="#categories" 
                className="btn btn-hero-explore" 
                onClick={(e) => handleScrollTo(e, "categories")}
              >
                <span>Explore Categories</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-arrow-icon">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a 
                href="#sourcing-request" 
                className="btn btn-hero-enquiry" 
                onClick={(e) => handleScrollTo(e, "sourcing-request")}
              >
                <span>Send an Enquiry</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-chat-bubble">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </a>
            </div>

            {/* Highlights Grid */}
            <div className="hero-highlights-grid">
              
              <div className="highlight-item">
                <div className="highlight-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="highlight-svg">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    <polyline points="9 11 11 13 15 9"></polyline>
                  </svg>
                </div>
                <div className="highlight-text">
                  <div className="highlight-title">Trusted</div>
                  <div className="highlight-subtitle">Manufacturers</div>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="highlight-svg">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                </div>
                <div className="highlight-text">
                  <div className="highlight-title">Quality</div>
                  <div className="highlight-subtitle">Checked</div>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="highlight-svg">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                  </svg>
                </div>
                <div className="highlight-text">
                  <div className="highlight-title">Door-to-Door</div>
                  <div className="highlight-subtitle">Delivery</div>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="highlight-svg">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
                  </svg>
                </div>
                <div className="highlight-text">
                  <div className="highlight-title">UK Business</div>
                  <div className="highlight-subtitle">Support</div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Product Image Visual */}
          <div className="hero-visual-block">
            <div className="hero-image-wrapper">
              <Image 
                src="/hero_products.png" 
                alt="Sourced product collection: luggage, camera, watch, home decor, cookware"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="hero-display-img"
                priority
              />
            </div>
          </div>

        </div>

        {/* Bottom Stats Banner */}
        <div className="hero-stats-banner">
          
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="stat-svg">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
            </div>
            <div className="stat-details">
              <div className="stat-number">15+</div>
              <div className="stat-label">Product Categories</div>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="stat-svg">
                <path d="M22 10v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10l3-5h14l3 5z"></path>
                <path d="M2 10h20"></path>
                <path d="M10 22V10"></path>
                <path d="M14 22V10"></path>
              </svg>
            </div>
            <div className="stat-details">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Manufacturing Partners</div>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="stat-svg">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <div className="stat-details">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Consumer Products</div>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="stat-svg">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <div className="stat-details">
              <div className="stat-number">UK</div>
              <div className="stat-label">Nationwide Delivery</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
