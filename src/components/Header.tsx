"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import "./Header.css";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [premiumHovered, setPremiumHovered] = useState(false);
  const [mobilePremiumHovered, setMobilePremiumHovered] = useState(false);
  const pathname = usePathname();

  const premiumHighlightStyle = {
    background: premiumHovered 
      ? "linear-gradient(135deg, #ffc837 0%, #fc4a1a 100%)" 
      : "linear-gradient(135deg, #e28a1c 0%, #ffc837 100%)",
    color: premiumHovered ? "#ffffff" : "#04162e",
    fontSize: "0.82rem",
    fontWeight: 700,
    padding: "0.5rem 1.1rem",
    borderRadius: "20px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: premiumHovered 
      ? "0 6px 20px rgba(226, 138, 28, 0.4)" 
      : "0 4px 15px rgba(226, 138, 28, 0.25)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    textDecoration: "none",
    transform: premiumHovered ? "translateY(-2px)" : "translateY(0)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer"
  };

  const mobilePremiumStyle = {
    background: mobilePremiumHovered 
      ? "linear-gradient(135deg, #ffc837 0%, #fc4a1a 100%)" 
      : "linear-gradient(135deg, #e28a1c 0%, #ffc837 100%)",
    color: mobilePremiumHovered ? "#ffffff" : "#04162e",
    fontSize: "1.05rem",
    fontWeight: 800,
    padding: "0.8rem 1.5rem",
    borderRadius: "8px",
    textAlign: "center" as const,
    boxShadow: "0 4px 12px rgba(226, 138, 28, 0.2)",
    border: "none",
    textDecoration: "none",
    display: "block",
    transition: "all 0.3s ease",
    cursor: "pointer"
  };
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="container header-container">
        <a href="/#hero" className="logo" onClick={(e) => handleLinkClick(e, "hero")}>
          <Image src="/logo.png" alt="THE SUPPLY HUT" width={320} height={70} className="logo-img" priority />
        </a>

        {/* Desktop Nav */}
        <nav className="nav-desktop">
          <a href="/#hero" className="nav-link" onClick={(e) => handleLinkClick(e, "hero")}>Home</a>
          <a href="/#categories" className="nav-link" onClick={(e) => handleLinkClick(e, "categories")}>Categories</a>
          <a href="/#services" className="nav-link" onClick={(e) => handleLinkClick(e, "services")}>Sourcing Services</a>
          <a 
            href="/sourcing-service" 
            style={premiumHighlightStyle}
            onMouseEnter={() => setPremiumHovered(true)}
            onMouseLeave={() => setPremiumHovered(false)}
          >
            Premium Plan
          </a>
          <a href="/Product Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="nav-link">Catalogues</a>
          <a href="/#how-it-works" className="nav-link" onClick={(e) => handleLinkClick(e, "how-it-works")}>How It Works</a>
          <a href="/#who-we-help" className="nav-link" onClick={(e) => handleLinkClick(e, "who-we-help")}>Who We Help</a>
          <a href="/#footer" className="nav-link" onClick={(e) => handleLinkClick(e, "footer")}>About Us</a>

          <a href="/#detailed-rfq" className="btn btn-header-enquiry" onClick={(e) => handleLinkClick(e, "detailed-rfq")}>
            <span>Send an Enquiry</span>
            <svg className="btn-chat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className={`nav-toggle ${mobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Navigation Drawer */}
        <div className={`nav-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
          <nav className="nav-mobile">
            <a href="/#hero" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "hero")}>Home</a>
            <a href="/#categories" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "categories")}>Categories</a>
            <a href="/#services" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "services")}>Sourcing Services</a>
            <a 
              href="/sourcing-service" 
              style={mobilePremiumStyle}
              onMouseEnter={() => setMobilePremiumHovered(true)}
              onMouseLeave={() => setMobilePremiumHovered(false)}
              onClick={() => setMobileMenuOpen(false)}
            >
              Premium Plan
            </a>
            <a href="/Product Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="nav-mobile-link" onClick={() => setMobileMenuOpen(false)}>Catalogues</a>
            <a href="/#how-it-works" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "how-it-works")}>How It Works</a>
            <a href="/#who-we-help" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "who-we-help")}>Who We Help</a>
            <a href="/#footer" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "footer")}>About Us</a>

            <a href="/#detailed-rfq" className="btn btn-header-enquiry w-full" onClick={(e) => handleLinkClick(e, "detailed-rfq")}>
              <span>Send an Enquiry</span>
              <svg className="btn-chat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
