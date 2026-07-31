"use client";

import React from "react";
import Image from "next/image";
import "./Categories.css";

interface CategoryItem {
  name: string;
  imagePath: string;
  icon: React.ReactNode;
}

export default function Categories() {
  const categories: CategoryItem[] = [
    {
      name: "Home & Kitchen",
      imagePath: "/categories/home and kitchen.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      )
    },
    {
      name: "Furniture",
      imagePath: "/categories/indoor furniture.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M18 10V4H6v6M4 10h16M5 10v10M19 10v10"></path>
        </svg>
      )
    },
    {
      name: "Garden & Outdoor",
      imagePath: "/categories/garden and outdor.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      )
    },
    {
      name: "Consumer Electronics",
      imagePath: "/categories/consumer electronics.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <rect x="2" y="2" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="12" y1="16" x2="12" y2="20"></line>
          <line x1="8" y1="20" x2="16" y2="20"></line>
        </svg>
      )
    },
    {
      name: "Bathroom & Household",
      imagePath: "/categories/bathroom_household.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M4 12V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8"></path>
          <path d="M2 12h20M2 18h20"></path>
          <circle cx="6" cy="15" r="1"></circle>
          <circle cx="12" cy="15" r="1"></circle>
          <circle cx="18" cy="15" r="1"></circle>
        </svg>
      )
    },
    {
      name: "Lighting",
      imagePath: "/categories/lighting.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <circle cx="12" cy="9" r="4"></circle>
          <path d="M9 18h6M10 22h4M12 2v3M4.22 4.22l2.12 2.12M19.78 4.22l-2.12 2.12"></path>
        </svg>
      )
    },
    {
      name: "Tools & Equipment",
      imagePath: "/categories/tools.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 0-7.94-7.94L3.6 11.6a8 8 0 0 0 11.3 11.3l8-8"></path>
        </svg>
      )
    },
    {
      name: "Sports & Fitness",
      imagePath: "/categories/sporys and fitness.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M6.5 6.5h11M18 3v7M6 3v7M3 6.5h3M18 6.5h3M6.5 14h11M18 10.5v7M6 10.5v7M3 14h3M18 14h3"></path>
        </svg>
      )
    },
    {
      name: "Toys & Games",
      imagePath: "/categories/toys.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="4"></circle>
          <line x1="12" y1="2" x2="12" y2="6"></line>
          <line x1="12" y1="18" x2="12" y2="22"></line>
          <line x1="2" y1="12" x2="6" y2="12"></line>
          <line x1="18" y1="12" x2="22" y2="12"></line>
        </svg>
      )
    },
    {
      name: "Pet Products",
      imagePath: "/categories/Pet products.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"></path>
          <path d="M20 10c0 5.52-4.48 10-10 10H4v-4c0-5.52 4.48-10 10-10"></path>
        </svg>
      )
    },
    {
      name: "Travel & Luggage",
      imagePath: "/categories/travel_luggage.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <rect x="4" y="6" width="16" height="14" rx="2" ry="2"></rect>
          <path d="M9 6V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M9 20v2M15 20v2"></path>
        </svg>
      )
    },
    {
      name: "Fashion & Accessories",
      imagePath: "/categories/fashion_accessories.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
      )
    },
    {
      name: "Office & Stationery",
      imagePath: "/categories/stationery.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      )
    },
    {
      name: "Beauty & Personal Care",
      imagePath: "/categories/beauty and persnal care.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M12 2a4 4 0 0 0-4 4v2h8V6a4 4 0 0 0-4-4zM6 8h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8z"></path>
          <line x1="12" y1="12" x2="12" y2="18"></line>
        </svg>
      )
    },
    {
      name: "Automotive Accessories",
      imagePath: "/categories/automotive_accessories.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M12 2v7M12 15v7M2 12h7M15 12h7"></path>
        </svg>
      )
    },
    {
      name: "Packaging & Supplies",
      imagePath: "/categories/packaging_supplies.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      )
    },
    {
      name: "Gifting Products",
      imagePath: "/categories/Gifting products.jpeg",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <polyline points="20 12 20 22 4 22 4 12"></polyline>
          <rect x="2" y="7" width="20" height="5"></rect>
          <line x1="12" y1="22" x2="12" y2="7"></line>
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
        </svg>
      )
    },
    {
      name: "Seasonal Products",
      imagePath: "/categories/Seasonal Products.jpeg",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cat-icon-svg">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      )
    }
  ];

  return (
    <section id="categories" className="categories-section">
      <div className="container">
        
        {/* Header Block */}
        <div className="categories-header text-center">
          <span className="section-gold-label">— PRODUCT CATEGORIES —</span>
          <h2 className="section-title">Product Categories</h2>
          <p className="section-desc max-w-600">
            We work with specialized factories across a wide range of consumer goods and commercial categories.
          </p>
        </div>

        {/* Categories Grid (4x4 on Desktop) */}
        <div className="categories-cards-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className="category-grid-card">
              
              {/* Product Image Panel */}
              <div className="category-card-image-box">
                <Image 
                  src={cat.imagePath} 
                  alt={cat.name}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="category-card-img"
                />
              </div>

              {/* Bottom White Text Drawer */}
              <div className="category-card-drawer">
                <div className="category-drawer-icon-box">
                  {cat.icon}
                </div>
                <span className="category-drawer-name">{cat.name}</span>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="categories-bottom-action text-center">
          <a href="/Product Catalogue.pdf" download="Product Catalogue.pdf" className="btn btn-download-catalogue" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="download-icon-svg">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Download Product Catalogue</span>
          </a>
        </div>

      </div>
    </section>
  );
}
