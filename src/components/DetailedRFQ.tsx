"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./DetailedRFQ.css";

export default function DetailedRFQ() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    emailAddress: "",
    countryCode: "+44",
    phoneNumber: "",
    productCategory: "",
    productDescription: "",
    productLink: "",
    estimatedQuantity: "",
    targetBudget: "",
    deliveryPostcode: "",
    additionalRequirements: ""
  });
  
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [customCountryCode, setCustomCountryCode] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleQuickRFQ = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (!customEvent.detail) return;
      
      const { activeTab, photoFile: quickPhotoFile, productLink: quickProductLink, productDescription: quickProductDescription } = customEvent.detail;
      
      setFormData(prev => ({
        ...prev,
        productLink: activeTab === "link" ? (quickProductLink || "") : prev.productLink,
        productDescription: activeTab === "description" ? (quickProductDescription || "") : prev.productDescription
      }));

      if (activeTab === "photo" && quickPhotoFile) {
        setPhotoFile(quickPhotoFile);
      }
    };

    window.addEventListener("quick-rfq-submit", handleQuickRFQ);
    return () => {
      window.removeEventListener("quick-rfq-submit", handleQuickRFQ);
    };
  }, []);

  const countryCodes = [
    { code: "+44", flag: "🇬🇧", name: "United Kingdom" },
    { code: "+86", flag: "🇨🇳", name: "China" },
    { code: "+91", flag: "🇮🇳", name: "India" },
    { code: "+852", flag: "🇭🇰", name: "Hong Kong" },
    { code: "+65", flag: "🇸🇬", name: "Singapore" },
    { code: "+971", flag: "🇦🇪", name: "UAE" },
    { code: "+60", flag: "🇲🇾", name: "Malaysia" },
    { code: "+92", flag: "🇵🇰", name: "Pakistan" },
    { code: "+880", flag: "🇧🇩", name: "Bangladesh" },
    { code: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
    { code: "+81", flag: "🇯🇵", name: "Japan" },
    { code: "+82", flag: "🇰🇷", name: "South Korea" },
    { code: "+1", flag: "🇺🇸", name: "USA/Canada" },
  ];

  const categoriesList = [
    "Home & Kitchen",
    "Furniture",
    "Garden & Outdoor",
    "Consumer Electronics",
    "Bathroom & Household",
    "Lighting",
    "Tools & Equipment",
    "Sports & Fitness",
    "Toys & Games",
    "Pet Products",
    "Travel & Luggage",
    "Fashion & Accessories",
    "Office & Stationery",
    "Beauty & Personal Care",
    "Automotive Accessories",
    "Packaging & Supplies"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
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
      dataToSend.append("formType", "detailed");
      dataToSend.append("fullName", formData.fullName);
      dataToSend.append("companyName", formData.companyName);
      dataToSend.append("emailAddress", formData.emailAddress);
      dataToSend.append("countryCode", formData.countryCode === "other" ? customCountryCode : formData.countryCode);
      dataToSend.append("phoneNumber", formData.phoneNumber);
      dataToSend.append("productCategory", formData.productCategory);
      dataToSend.append("productDescription", formData.productDescription);
      dataToSend.append("productLink", formData.productLink);
      dataToSend.append("estimatedQuantity", formData.estimatedQuantity);
      dataToSend.append("targetBudget", formData.targetBudget);
      dataToSend.append("deliveryPostcode", formData.deliveryPostcode);
      dataToSend.append("additionalRequirements", formData.additionalRequirements);
      
      if (photoFile) {
        dataToSend.append("photoFile", photoFile);
      }

      const response = await fetch("/api/send-rfq", {
        method: "POST",
        body: dataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit request.");
      }

      // Show success state instead of redirecting
      setSubmitted(true);
    } catch (err: any) {
      console.error(err);
      alert(`Error submitting request: ${err.message || "Something went wrong"}`);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section id="detailed-rfq" className="detailed-rfq-section">
      <div className="container">
        
        {/* Header Block */}
        <div className="rfq-header text-center">
          <div className="rfq-header-icon-main">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rfq-main-svg">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
          </div>
          <h2 className="section-title">Start Your Sourcing Request (RFQ)</h2>
          <div className="gold-accent-line mx-auto"></div>
          <p className="rfq-header-subtitle">
            Tell us what product you need.<br />
            Upload a product photo, share a product link, or describe your requirements.<br />
            Our sourcing team will review your request and contact you with the most suitable sourcing options.
          </p>
        </div>

        {/* Unified Sourcing Request Form */}
        <div className="rfq-form-card">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="rfq-detailed-form">
            
            {/* SECTION 1: Contact Information */}
            <div className="form-section-block">
              <div className="form-section-header">
                <div className="form-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="fs-svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <h3 className="form-section-title">1. Contact Information</h3>
              </div>

              <div className="form-grid-3">
                <div className="form-group-item">
                  <label className="form-item-label">Full Name <span className="text-red">*</span></label>
                  <input 
                    type="text" 
                    name="fullName" 
                    value={formData.fullName} 
                    onChange={handleInputChange} 
                    placeholder="Enter your full name" 
                    className="form-item-input" 
                    required 
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-item-label">Company Name (Optional)</label>
                  <input 
                    type="text" 
                    name="companyName" 
                    value={formData.companyName} 
                    onChange={handleInputChange} 
                    placeholder="Enter your company name" 
                    className="form-item-input" 
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-item-label">Email Address <span className="text-red">*</span></label>
                  <input 
                    type="email" 
                    name="emailAddress" 
                    value={formData.emailAddress} 
                    onChange={handleInputChange} 
                    placeholder="Enter your email address" 
                    className="form-item-input" 
                    required 
                  />
                </div>
              </div>

              <div className="form-grid-3 mt-4">
                <div className="form-group-item span-2">
                  <label className="form-item-label">Phone / WhatsApp Number <span className="text-red">*</span></label>
                  <div className="phone-input-wrapper">
                    <select 
                      name="countryCode" 
                      value={formData.countryCode} 
                      onChange={handleInputChange} 
                      className="country-code-selector-select"
                    >
                      {countryCodes.map((c, idx) => (
                        <option key={idx} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                      <option value="other">🌐 Other</option>
                    </select>
                    {formData.countryCode === "other" && (
                      <input 
                        type="text" 
                        placeholder="+XX" 
                        value={customCountryCode} 
                        onChange={(e) => setCustomCountryCode(e.target.value)} 
                        className="custom-country-code-input"
                        required 
                      />
                    )}
                    <input 
                      type="tel" 
                      name="phoneNumber" 
                      value={formData.phoneNumber} 
                      onChange={handleInputChange} 
                      placeholder="Enter your phone number" 
                      className="form-item-input-phone" 
                      required 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: Product Information */}
            <div className="form-section-block">
              <div className="form-section-header">
                <div className="form-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="fs-svg">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                  </svg>
                </div>
                <h3 className="form-section-title">2. Product Information</h3>
              </div>

              <div className="form-grid-2">
                <div className="form-group-item">
                  <label className="form-item-label">Product Category <span className="text-red">*</span></label>
                  <select 
                    name="productCategory" 
                    value={formData.productCategory} 
                    onChange={handleInputChange} 
                    className="form-item-select" 
                    required
                  >
                    <option value="">Select a category</option>
                    {categoriesList.map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group-item">
                  <label className="form-item-label">Product Description <span className="text-red">*</span></label>
                  <textarea 
                    name="productDescription" 
                    value={formData.productDescription} 
                    onChange={handleInputChange} 
                    placeholder="Describe the product you are looking for" 
                    className="form-item-textarea" 
                    rows={3}
                    required 
                  />
                </div>
              </div>

              <div className="form-grid-2 mt-4">
                <div className="form-group-item">
                  <label className="form-item-label">Product Link (Optional)</label>
                  <input 
                    type="url" 
                    name="productLink" 
                    value={formData.productLink} 
                    onChange={handleInputChange} 
                    placeholder="Paste product link here (e.g. website, marketplace)" 
                    className="form-item-input" 
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-item-label">Upload Product Photo / PDF (Optional)</label>
                  <div className="drag-drop-upload-box" onClick={triggerFileInput}>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept="image/*,application/pdf"
                      className="hidden-file-input" 
                    />
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="upload-cloud-svg">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <div className="upload-text-box">
                      <span className="upload-bold-text">Click to upload</span> or drag and drop
                      <span className="upload-sub-text">JPG, PNG, PDF (Max 10MB)</span>
                    </div>
                    {photoFile && (
                      <div className="selected-file-pill">
                        📎 {photoFile.name}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: Order Information */}
            <div className="form-section-block">
              <div className="form-section-header">
                <div className="form-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="fs-svg">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="9" y1="9" x2="15" y2="9"></line>
                    <line x1="9" y1="13" x2="15" y2="13"></line>
                    <line x1="9" y1="17" x2="15" y2="17"></line>
                  </svg>
                </div>
                <h3 className="form-section-title">3. Order Information</h3>
              </div>

              <div className="form-grid-3">
                <div className="form-group-item">
                  <label className="form-item-label">Estimated Quantity (MOQ)</label>
                  <input 
                    type="text" 
                    name="estimatedQuantity" 
                    value={formData.estimatedQuantity} 
                    onChange={handleInputChange} 
                    placeholder="e.g. 500 pcs" 
                    className="form-item-input" 
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-item-label">Target Budget (Optional)</label>
                  <input 
                    type="text" 
                    name="targetBudget" 
                    value={formData.targetBudget} 
                    onChange={handleInputChange} 
                    placeholder="e.g. £1,000" 
                    className="form-item-input" 
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-item-label">Delivery Postcode</label>
                  <input 
                    type="text" 
                    name="deliveryPostcode" 
                    value={formData.deliveryPostcode} 
                    onChange={handleInputChange} 
                    placeholder="e.g. EC1V 2NX" 
                    className="form-item-input" 
                  />
                </div>
              </div>

              <div className="form-group-item mt-4">
                <label className="form-item-label">Additional Requirements</label>
                <textarea 
                  name="additionalRequirements" 
                  value={formData.additionalRequirements} 
                  onChange={handleInputChange} 
                  placeholder="Any other details that will help us understand your requirements" 
                  className="form-item-textarea" 
                  rows={3}
                />
              </div>
            </div>



            {/* Submit Button */}
            <div className="detailed-form-submit-container">
              <button type="submit" className="btn btn-detailed-submit" disabled={isSubmitting}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="submit-plane-svg">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                <span>{isSubmitting ? "Submitting Request..." : "Submit Sourcing Request"}</span>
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
              <p>Thank you for submitting your sourcing request. Our global sourcing team has received your details and will get back to you with manufacturer matches within 24-48 hours.</p>
              <button 
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: "",
                    companyName: "",
                    emailAddress: "",
                    countryCode: "+44",
                    phoneNumber: "",
                    productCategory: "",
                    productDescription: "",
                    productLink: "",
                    estimatedQuantity: "",
                    targetBudget: "",
                    deliveryPostcode: "",
                    additionalRequirements: ""
                  });
                  setPhotoFile(null);
                }} 
                className="btn btn-detailed-submit mt-4"
                style={{ width: "auto", display: "inline-flex", margin: "1.5rem auto 0 auto" }}
              >
                Submit Another Request
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
