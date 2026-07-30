"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import "./SourcingForm.css";

type TabType = "photo" | "link" | "description";

export default function SourcingForm() {
  const [activeTab, setActiveTab] = useState<TabType>("photo");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [productLink, setProductLink] = useState("");
  const [productDescription, setProductDescription] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const dataToSend = new FormData();
      dataToSend.append("formType", "quick");
      dataToSend.append("activeTab", activeTab);

      if (activeTab === "photo" && photoFile) {
        dataToSend.append("photoFile", photoFile);
      } else if (activeTab === "link") {
        dataToSend.append("productLink", productLink);
      } else if (activeTab === "description") {
        dataToSend.append("productDescription", productDescription);
      }

      const response = await fetch("/api/send-rfq", {
        method: "POST",
        body: dataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit request.");
      }

      setSubmitted(true);
    } catch (err: any) {
      console.error(err);
      alert(`Error submitting request: ${err.message || "Something went wrong"}`);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section id="sourcing-request" className="rfq-section">
      <div className="container">
        
        {/* Header Block */}
        <div className="rfq-header text-center">
          <h2 className="section-title">Can't Find the Product You Need?</h2>
          <div className="gold-accent-line mx-auto"></div>
          <p className="section-desc max-w-600">
            Send us a photo, product link or short description. Our sourcing team will find the right product from trusted manufacturers.
          </p>
        </div>

        {/* Interactive Tabbed RFQ Form */}
        <div className="rfq-form-card">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              
              {/* Tab Toggles (3 Cards) */}
              <div className="rfq-tabs-grid">
                
                {/* Photo Tab */}
                <div 
                  className={`rfq-tab-item ${activeTab === "photo" ? "active" : ""}`}
                  onClick={() => handleTabChange("photo")}
                >
                  <div className="rfq-tab-icon-box">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-tab-svg">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                      <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                  </div>
                  <h3 className="rfq-tab-title">Send a Photo</h3>
                  <p className="rfq-tab-desc">Upload a clear photo of the product you are looking for.</p>
                  
                  {activeTab === "photo" && (
                    <div className="rfq-tab-field-container" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept="image/*"
                        className="hidden-file-input" 
                      />
                      <button 
                        type="button" 
                        onClick={triggerFileInput} 
                        className="btn btn-tab-action"
                      >
                        {photoFile ? photoFile.name : "Choose Photo"}
                      </button>
                    </div>
                  )}
                </div>

                {/* Link Tab */}
                <div 
                  className={`rfq-tab-item ${activeTab === "link" ? "active" : ""}`}
                  onClick={() => handleTabChange("link")}
                >
                  <div className="rfq-tab-icon-box">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-tab-svg">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                  </div>
                  <h3 className="rfq-tab-title">Send a Product Link</h3>
                  <p className="rfq-tab-desc">Share a link from any website, marketplace or store.</p>
                  
                  {activeTab === "link" && (
                    <div className="rfq-tab-field-container" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="url" 
                        value={productLink} 
                        onChange={(e) => setProductLink(e.target.value)} 
                        placeholder="Paste link here..." 
                        className="rfq-tab-input-text" 
                        required
                      />
                    </div>
                  )}
                </div>

                {/* Description Tab */}
                <div 
                  className={`rfq-tab-item ${activeTab === "description" ? "active" : ""}`}
                  onClick={() => handleTabChange("description")}
                >
                  <div className="rfq-tab-icon-box">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-tab-svg">
                      <path d="M12 20h9"></path>
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                    </svg>
                  </div>
                  <h3 className="rfq-tab-title">Describe the Product</h3>
                  <p className="rfq-tab-desc">Provide a short description of the product you need.</p>
                  
                  {activeTab === "description" && (
                    <div className="rfq-tab-field-container" onClick={(e) => e.stopPropagation()}>
                      <textarea 
                        value={productDescription} 
                        onChange={(e) => setProductDescription(e.target.value)} 
                        placeholder="Write description here..." 
                        rows={2} 
                        className="rfq-tab-textarea" 
                        required
                      />
                    </div>
                  )}
                </div>

              </div>

              {/* Main Submit Button */}
              <div className="rfq-submit-container text-center">
                <button type="submit" className="btn btn-rfq-submit" disabled={isSubmitting}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="submit-plane-svg">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                  <span>{isSubmitting ? "Submitting Request..." : "Submit a Product Request (RFQ)"}</span>
                </button>
              </div>

            </form>
          ) : (
            <div className="rfq-success-message text-center animate-fade-in">
              <div className="rfq-success-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="success-check-svg">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3>Request Submitted Successfully!</h3>
              <p>Our global sourcing team has received your details and will get back to you with manufacturer matches within 24-48 hours.</p>
              <button onClick={() => setSubmitted(false)} className="btn btn-secondary btn-sm mt-3">
                Submit Another Request
              </button>
            </div>
          )}
        </div>

        {/* Sourcing Highlights Row */}
        <div className="rfq-highlights-row">
          
          <div className="rfq-highlight-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-hl-svg">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            <span className="rfq-hl-label">Fast Response</span>
          </div>

          <div className="rfq-highlight-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-hl-svg">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="12" r="6"></circle>
              <circle cx="12" cy="12" r="2"></circle>
            </svg>
            <span className="rfq-hl-label">Expert Sourcing</span>
          </div>

          <div className="rfq-highlight-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-hl-svg">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
              <line x1="7" y1="7" x2="7.01" y2="7"></line>
            </svg>
            <span className="rfq-hl-label">Best Price Match</span>
          </div>

          <div className="rfq-highlight-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-hl-svg">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <polyline points="9 11 11 13 15 9"></polyline>
            </svg>
            <span className="rfq-hl-label">Quality Assured</span>
          </div>

        </div>

        {/* WhatsApp Banner with CSS Mockup of Smartphone */}
        <div className="whatsapp-banner-card">
          <div className="whatsapp-banner-grid">
            
            {/* Left Content */}
            <div className="whatsapp-left-info">
              <div className="whatsapp-icon-circle-large">
                <svg viewBox="0 0 24 24" fill="currentColor" className="wa-bubble-svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.705 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"></path>
                </svg>
              </div>
              <h2 className="wa-title">Prefer to chat with our team?</h2>
              <p className="wa-desc">
                Chat with our team on WhatsApp for quick assistance and product enquiries.
              </p>
              <a 
                href="https://wa.me/447345953795" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-wa-chat"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="wa-btn-svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"></path>
                </svg>
                <span>Chat on WhatsApp</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="wa-btn-arrow">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>

            {/* Right Smartphone CSS Mockup */}
            <div className="whatsapp-phone-mockup-wrapper">
              <div className="phone-bezel">
                <div className="phone-screen">
                  
                  {/* Status Bar */}
                  <div className="phone-status-bar">
                    <span className="phone-time">9:41</span>
                    <div className="phone-notch"></div>
                    <div className="phone-signals">
                      <span className="signal-bars">📶</span>
                      <span className="battery-icon">🔋</span>
                    </div>
                  </div>

                  {/* WA Chat Header */}
                  <div className="wa-chat-header">
                    <div className="wa-back-arrow">←</div>
                    <div className="wa-profile-pic">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="wa-header-avatar">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
                      </svg>
                    </div>
                    <div className="wa-user-details">
                      <div className="wa-user-name">The Supply Hut</div>
                      <div className="wa-user-status">Business Account</div>
                    </div>
                    <div className="wa-header-icons">
                      <span>📞</span>
                      <span>⋮</span>
                    </div>
                  </div>

                  {/* WA Chat Messages Area */}
                  <div className="wa-chat-body">
                    
                    {/* Date Divider */}
                    <div className="wa-date-divider">TODAY</div>

                    {/* Received Message Bubble */}
                    <div className="wa-msg-bubble wa-received">
                      <div className="wa-msg-text">
                        Hi, I'm looking for a product similar to this...
                      </div>
                      
                      {/* Attached Product Photo */}
                      <div className="wa-attached-image-wrapper">
                        <Image 
                          src="/whatsapp_product.png" 
                          alt="Attached candle lanterns and white ceramic vases"
                          width={240}
                          height={200}
                          className="wa-attached-img"
                        />
                      </div>
                      
                      <div className="wa-msg-time">10:30 AM</div>
                    </div>

                  </div>

                  {/* Chat Input Area */}
                  <div className="wa-chat-footer">
                    <div className="wa-input-pill">
                      <span>😊</span>
                      <span className="wa-input-placeholder">Type a message</span>
                      <span>📷</span>
                    </div>
                    <div className="wa-send-mic">
                      🎤
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
