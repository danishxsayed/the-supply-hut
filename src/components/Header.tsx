"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import "./Header.css";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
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
          <a href="/Product Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="nav-link">Catalogues</a>
          <a href="/#how-it-works" className="nav-link" onClick={(e) => handleLinkClick(e, "how-it-works")}>How It Works</a>
          <a href="/#who-we-help" className="nav-link" onClick={(e) => handleLinkClick(e, "who-we-help")}>Who We Help</a>
          <a href="/#footer" className="nav-link" onClick={(e) => handleLinkClick(e, "footer")}>About Us</a>
          <a href="/#detailed-rfq" className="nav-link" onClick={(e) => handleLinkClick(e, "detailed-rfq")}>Contact</a>
          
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
            <a href="/Product Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="nav-mobile-link" onClick={() => setMobileMenuOpen(false)}>Catalogues</a>
            <a href="/#how-it-works" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "how-it-works")}>How It Works</a>
            <a href="/#who-we-help" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "who-we-help")}>Who We Help</a>
            <a href="/#footer" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "footer")}>About Us</a>
            <a href="/#detailed-rfq" className="nav-mobile-link" onClick={(e) => handleLinkClick(e, "detailed-rfq")}>Contact</a>
            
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
