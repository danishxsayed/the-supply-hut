"use client";

import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import "./Footer.css";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    } else {
      router.push(`/#${id}`);
    }
  };

  const handleScrollToForm = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      const element = document.getElementById("detailed-rfq");
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    } else {
      router.push("/#detailed-rfq");
    }
  };

  return (
    <footer id="footer" className="footer">
      <div className="container footer-grid">

        {/* Column 1: Brand Info & Socials */}
        <div className="footer-brand">
          <a href="/#hero" className="logo mb-4" onClick={(e) => handleScrollToSection(e, "hero")}>
            <Image src="/logo.png" alt="THE SUPPLY HUT" width={260} height={60} className="logo-img-footer" />
          </a>
          <p className="footer-tagline">
            We source quality products from China and help businesses across the UK grow with reliable supply and trusted support.
          </p>
          <div className="footer-socials-row">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="social-svg">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="social-svg">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="social-svg">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="https://wa.me/447345953795" target="_blank" rel="noopener noreferrer" className="social-icon-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="social-svg">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-links-col">
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/#hero" onClick={(e) => handleScrollToSection(e, "hero")}>Home</a></li>
            <li><a href="/#categories" onClick={(e) => handleScrollToSection(e, "categories")}>Categories</a></li>
            <li><a href="/#services" onClick={(e) => handleScrollToSection(e, "services")}>Sourcing Services</a></li>
            <li><a href="/sourcing-service">Premium Plan</a></li>
            <li><a href="/#how-it-works" onClick={(e) => handleScrollToSection(e, "how-it-works")}>How It Works</a></li>
            <li><a href="/Product Catalogue.pdf" target="_blank" rel="noopener noreferrer">Catalogues</a></li>
            <li><a href="/#detailed-rfq" onClick={handleScrollToForm}>Contact</a></li>
          </ul>
        </div>

        {/* Column 3: Our Services */}
        <div className="footer-links-col">
          <h4 className="footer-title">Our Services</h4>
          <ul className="footer-links">
            <li><span>Product Sourcing</span></li>
            <li><span>Supplier Verification</span></li>
            <li><span>Quality Inspection</span></li>
            <li><span>Logistics & Shipping</span></li>
            <li><span>Customs Clearance</span></li>
            <li><span>Door to Door Delivery</span></li>
          </ul>
        </div>
        {/* Column 4: Contact Info */}
        <div className="footer-links-col">
          <h4 className="footer-title">Contact Information</h4>
          <ul className="footer-contact-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact-svg-icon">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>+44 7345953795</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact-svg-icon">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <a href="mailto:sales@thesupplyhut.com">sales@thesupplyhut.com</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact-svg-icon flex-shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span className="contact-address-text">25 City Road, London EC1Y 1AA, United Kingdom</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact-svg-icon">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Mon - Fri: 9:00 AM - 5:30 PM</span>
            </li>
          </ul>
        </div>
        {/* Column 5: Request a Quote */}
        <div className="footer-links-col">
          <h4 className="footer-title">Request a Quote</h4>
          <p className="footer-quote-text">
            Submit your sourcing request and our team will get back to you with the best options.
          </p>
          <a href="/#detailed-rfq" onClick={handleScrollToForm} className="btn btn-footer-quote">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="footer-quote-plane">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
            <span>Submit Your Request</span>
          </a>
        </div>

      </div>

      <div className="container footer-bottom">
        <span className="copyright-text">
          &copy; 2025 The Supply Hut. All rights reserved.
        </span>
        <span className="trading-address-text">
          BM Infinity Group Ltd., 25 City Road, London EC1Y 1AA, United Kingdom
        </span>
      </div>
    </footer>
  );
}
