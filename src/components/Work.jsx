import React from 'react';
import { portfolioData } from '../data/portfolioData';
import TypewriterHeading from './TypewriterHeading';

export default function Work({ onSelectProject }) {

  const renderProjectMockup = (project) => {
    if (project.image) {
      return (
        <div className="project-image-wrapper">
          <img
            src={project.image}
            alt={project.title}
            className="project-preview-img"
          />
        </div>
      );
    }

    if (project.video) {
      return (
        <div className="portrait-video-wrapper">
          <video
            src={project.video}
            autoPlay
            loop
            muted
            playsInline
            className="portrait-video"
          />
        </div>
      );
    }

    if (project.id === 7) {
      return (
        <div className="phone-showcase-wrapper" aria-hidden="true">
          {/* Screen 1: OTP Sign-Up */}
          <div className="mini-phone">
            <div className="mini-phone-notch" />
            <div className="mini-phone-screen">
              <div className="mp-brand mp-brand-organi">organi.fit</div>
              <div className="mp-title">Verify OTP</div>
              <div className="mp-sub">Sent to +91 98••• ••244</div>
              <div className="mp-otp-row">
                <span className="mp-otp-box">4</span>
                <span className="mp-otp-box">8</span>
                <span className="mp-otp-box">2</span>
                <span className="mp-otp-box mp-otp-active">|</span>
              </div>
              <div className="mp-link mp-link-organi">Resend in 00:24</div>
              <div className="mp-btn mp-btn-organi">Verify &amp; Continue</div>
            </div>
          </div>

          {/* Screen 2: Product Listing (Center Focus) */}
          <div className="mini-phone mini-phone-center">
            <div className="mini-phone-notch" />
            <div className="mini-phone-screen">
              <div className="mp-search-bar">Search organic groceries</div>
              <div className="mp-cat-row">
                <span className="mp-cat-pill mp-cat-organi">All</span>
                <span className="mp-cat-pill">Fresh</span>
                <span className="mp-cat-pill">Pantry</span>
              </div>
              <div className="mp-product-card">
                <div className="mp-product-img mp-img-greens" />
                <div className="mp-product-info">
                  <div className="mp-product-name">Organic Baby Spinach</div>
                  <div className="mp-product-row">
                    <span className="mp-price">₹65</span>
                    <span className="mp-add-btn mp-btn-organi">Add</span>
                  </div>
                </div>
              </div>
              <div className="mp-product-card">
                <div className="mp-product-img mp-img-honey" />
                <div className="mp-product-info">
                  <div className="mp-product-name">Raw Forest Honey</div>
                  <div className="mp-product-row">
                    <span className="mp-price">₹340</span>
                    <span className="mp-add-btn mp-btn-organi">Add</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Screen 3: Cart & Order Tracking */}
          <div className="mini-phone">
            <div className="mini-phone-notch" />
            <div className="mini-phone-screen">
              <div className="mp-title">Order Tracking</div>
              <div className="mp-sub">Order #OF-2048</div>
              <div className="mp-track-list">
                <div className="mp-track-item">
                  <span className="mp-track-dot mp-dot-organi" />
                  <span>Confirmed</span>
                </div>
                <div className="mp-track-item">
                  <span className="mp-track-dot mp-dot-organi" />
                  <span>Packed</span>
                </div>
                <div className="mp-track-item">
                  <span className="mp-track-dot" />
                  <span>Out for delivery</span>
                </div>
              </div>
              <div className="mp-summary-box">
                <span>Total paid</span>
                <strong>₹405</strong>
              </div>
              <div className="mp-outline-btn">Cancel Order</div>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 8) {
      return (
        <div className="phone-showcase-wrapper" aria-hidden="true">
          {/* Screen 1: Doctor Selection */}
          <div className="mini-phone">
            <div className="mini-phone-notch" />
            <div className="mini-phone-screen">
              <div className="mp-brand mp-brand-kims">KIMS Health</div>
              <div className="mp-title">Choose Doctor</div>
              <div className="mp-doc-card">
                <div className="mp-doc-avatar">DR</div>
                <div>
                  <div className="mp-product-name">Dr. Nair</div>
                  <div className="mp-sub">Cardiology · 12 yrs</div>
                </div>
              </div>
              <div className="mp-doc-card mp-doc-selected">
                <div className="mp-doc-avatar mp-avatar-kims">AS</div>
                <div>
                  <div className="mp-product-name">Dr. Sharma</div>
                  <div className="mp-sub">Internal Med · 9 yrs</div>
                </div>
              </div>
              <div className="mp-btn mp-btn-kims">Select Slot</div>
            </div>
          </div>

          {/* Screen 2: Slot Selection (Center Focus) */}
          <div className="mini-phone mini-phone-center">
            <div className="mini-phone-notch" />
            <div className="mini-phone-screen">
              <div className="mp-title">Pick Date &amp; Slot</div>
              <div className="mp-sub">OPD Consultation · Dr. Sharma</div>
              <div className="mp-date-row">
                <span className="mp-date-pill">
                  <small>Mon</small>
                  <strong>12</strong>
                </span>
                <span className="mp-date-pill mp-date-active">
                  <small>Tue</small>
                  <strong>13</strong>
                </span>
                <span className="mp-date-pill">
                  <small>Wed</small>
                  <strong>14</strong>
                </span>
              </div>
              <div className="mp-slot-label">Morning Slots</div>
              <div className="mp-slot-grid">
                <span className="mp-slot">09:30 AM</span>
                <span className="mp-slot mp-slot-active">10:15 AM</span>
                <span className="mp-slot">11:00 AM</span>
                <span className="mp-slot">11:45 AM</span>
              </div>
              <div className="mp-btn mp-btn-kims">Proceed to Pay</div>
            </div>
          </div>

          {/* Screen 3: Payment Options */}
          <div className="mini-phone">
            <div className="mini-phone-notch" />
            <div className="mini-phone-screen">
              <div className="mp-title">Payment</div>
              <div className="mp-sub">Tue, 13 · 10:15 AM</div>
              <div className="mp-pay-option mp-pay-selected">
                <span className="mp-radio mp-radio-active" />
                <div>
                  <div className="mp-product-name">Pay Online</div>
                  <div className="mp-sub">UPI, Card, Net Banking</div>
                </div>
              </div>
              <div className="mp-pay-option">
                <span className="mp-radio" />
                <div>
                  <div className="mp-product-name">Pay at Hospital</div>
                  <div className="mp-sub">At reception desk</div>
                </div>
              </div>
              <div className="mp-summary-box">
                <span>Consultation</span>
                <strong>₹600</strong>
              </div>
              <div className="mp-btn mp-btn-kims">Confirm Booking</div>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 3) {
      return (
        <div className="mockup-preview-wrapper">
          <div className="mockup-window">
            <div className="mockup-titlebar">
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <span style={{ fontSize: '9px', color: '#64748B', marginLeft: '4px', fontWeight: 600 }}>
                Sagar World • Archive
              </span>
            </div>
            <div className="mockup-body">
              <div style={{ width: '60%', height: '10px', background: '#00167A', borderRadius: '2px', marginBottom: '8px' }}></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <div style={{ height: '36px', background: '#EBF3FF', borderRadius: '4px', border: '1px solid #D3E2FF' }}></div>
                <div style={{ height: '36px', background: '#F1F5F9', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 4) {
      return (
        <div className="mockup-preview-wrapper">
          <div className="mockup-window">
            <div className="mockup-titlebar">
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <span style={{ fontSize: '9px', color: '#64748B', marginLeft: '4px', fontWeight: 600 }}>
                SaaS Revamp
              </span>
            </div>
            <div className="mockup-body">
              <div style={{ height: '10px', width: '45%', background: '#00167A', borderRadius: '2px', marginBottom: '6px' }}></div>
              <div style={{ height: '6px', width: '70%', background: '#E2E8F0', borderRadius: '2px', marginBottom: '8px' }}></div>
              <div style={{ display: 'flex', gap: '4px' }}>
                <span style={{ background: '#00167A', width: '36px', height: '14px', borderRadius: '3px' }}></span>
                <span style={{ background: '#E2E8F0', width: '36px', height: '14px', borderRadius: '3px' }}></span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 5) {
      return (
        <div className="mockup-preview-wrapper">
          <div className="mockup-window" style={{ width: '85%' }}>
            <div className="mockup-titlebar">
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <span style={{ fontSize: '9px', color: '#64748B', marginLeft: '4px', fontWeight: 600 }}>
                Email Framework
              </span>
            </div>
            <div className="mockup-body" style={{ alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '24px', height: '24px', background: '#00167A', borderRadius: '50%', marginBottom: '4px' }}></div>
              <div style={{ height: '8px', width: '50%', background: '#0F172A', borderRadius: '2px', marginBottom: '4px' }}></div>
              <div style={{ background: '#00167A', width: '55px', height: '14px', borderRadius: '3px' }}></div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mockup-preview-wrapper">
        <div className="mockup-window">
          <div className="mockup-titlebar">
            <div className="mockup-dot"></div>
            <div className="mockup-dot"></div>
            <div className="mockup-dot"></div>
            <span style={{ fontSize: '9px', color: '#64748B', marginLeft: '4px', fontWeight: 600 }}>
              Brand Tokens
            </span>
          </div>
          <div className="mockup-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ width: '32px', height: '32px', background: '#00167A', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontWeight: 800, fontSize: '12px' }}>
                Δ
              </div>
              <div>
                <div style={{ height: '10px', width: '50px', background: '#0F172A', borderRadius: '2px', marginBottom: '3px' }}></div>
                <div style={{ height: '6px', width: '35px', background: '#94A3B8', borderRadius: '2px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="section" id="work">
      <div className="container">
        
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <TypewriterHeading text="Selected Work" />
          <p className="section-subtitle" style={{ marginTop: '0.85rem' }}>
            A curated selection of digital products, AI systems, and brand platforms.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {portfolioData.projects.filter((project) => !project.hidden).map((project) => (
            <article
              className="project-card"
              key={project.id}
            >
              <div className="project-thumbnail">
                {renderProjectMockup(project)}
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.tagline}</p>
                <div className="project-tools-row">
                  {project.tools.map((tool, idx) => (
                    <span className="project-tool-tag" key={idx}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
