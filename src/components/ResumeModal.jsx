import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" style={{ maxWidth: '840px' }} onClick={(e) => e.stopPropagation()}>

        <div className="modal-header-sticky">
          <div className="modal-header-title">
            <span style={{ display: 'inline-block', width: '8px', height: '8px', background: '#00167A', borderRadius: '50%' }}></span>
            <span>Resume Preview</span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="resume-view-paper">

            {/* Resume Header */}
            <div className="resume-header">
              <div className="resume-header-brand">
                <h2 className="resume-header-name">Shreya Hegde</h2>
                <div className="resume-header-title">Product Designer | UI/UX Designer</div>
              </div>
              <div className="resume-contact-details">
                <div>{portfolioData.personal.location}</div>
                <div><a href={`mailto:${portfolioData.personal.email}`} style={{ color: '#00167A' }}>{portfolioData.personal.email}</a></div>
                <div>{portfolioData.personal.phone}</div>
                <div style={{ marginTop: '2px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <a href={portfolioData.personal.socials.behance} target="_blank" rel="noopener noreferrer" style={{ color: '#00167A', fontWeight: 600 }}>Behance</a>
                  <span>•</span>
                  <a href={portfolioData.personal.socials.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#00167A', fontWeight: 600 }}>LinkedIn</a>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="resume-block">
              <h4 className="resume-block-title">Summary</h4>
              <p className="resume-block-text">
                {portfolioData.personal.summary}
              </p>
            </div>

            {/* Skills */}
            <div className="resume-block">
              <h4 className="resume-block-title">Skills</h4>
              <p className="resume-competency-line">
                <strong>Product Design:</strong> Interaction design, visual design, user flows, information architecture, wireframing, typography, layout, high-fidelity prototyping, mobile app design (iOS and hybrid), responsive web design, dashboard design, UX writing
              </p>
              <p className="resume-competency-line">
                <strong>User Research:</strong> User interviews, usability testing, competitive analysis, heuristic evaluation, personas, journey mapping
              </p>
              <p className="resume-competency-line">
                <strong>AI Design:</strong> AI-assisted prototyping, conversational UX, chatbot design, prompt engineering
              </p>
              <p className="resume-competency-line">
                <strong>Tools:</strong> Figma, Figma AI, Adobe XD, Miro, Photoshop, Illustrator, Claude, Lovable, Stitch, Antigravity
              </p>
              <p className="resume-competency-line">
                <strong>Languages:</strong> English, Hindi, Kannada
              </p>
            </div>

            {/* Experience */}
            <div className="resume-block">
              <h4 className="resume-block-title">Experience</h4>
              {portfolioData.experience.map((exp) => (
                <div key={exp.id} className="resume-exp-item">
                  <div className="resume-exp-headline">
                    <span className="resume-exp-role">{exp.role}, <strong>{exp.company}</strong></span>
                    <span className="resume-exp-duration">{exp.duration}</span>
                  </div>
                  <ul className="resume-exp-list" style={{ marginTop: '6px' }}>
                    {exp.contributions.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="resume-block">
              <h4 className="resume-block-title">Projects</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                <div className="resume-project-item" style={{ padding: '0.65rem 0.85rem', background: '#F8FAFC', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                  <strong style={{ fontSize: '0.85rem', color: '#0F172A' }}>Organi.fit, E-commerce Mobile App Concept (2025)</strong>
                  <p style={{ fontSize: '0.78rem', color: '#475569', margin: '2px 0 0 0' }}>End-to-end app flows, edge states, heuristic evaluation, competitor benchmark</p>
                </div>
                <div className="resume-project-item" style={{ padding: '0.65rem 0.85rem', background: '#F8FAFC', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                  <strong style={{ fontSize: '0.85rem', color: '#0F172A' }}>KIMS Health, iOS Patient App Concept (2025)</strong>
                  <p style={{ fontSize: '0.78rem', color: '#475569', margin: '2px 0 0 0' }}>iOS booking &amp; payment flow, paper prototypes to high-fidelity UI</p>
                </div>
                <div className="resume-project-item" style={{ padding: '0.65rem 0.85rem', background: '#F8FAFC', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                  <strong style={{ fontSize: '0.85rem', color: '#0F172A' }}>KIMS Hospital, Receptionist Dashboard Concept (2025)</strong>
                  <p style={{ fontSize: '0.78rem', color: '#475569', margin: '2px 0 0 0' }}>Responsive dashboard on a 12-column grid</p>
                </div>
                <div className="resume-project-item" style={{ padding: '0.65rem 0.85rem', background: '#F8FAFC', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                  <strong style={{ fontSize: '0.85rem', color: '#0F172A' }}>Party Booking Chatbot, Working Prototype</strong>
                  <p style={{ fontSize: '0.78rem', color: '#475569', margin: '2px 0 0 0' }}>End-to-end booking conversation built with AI tools</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="resume-block">
              <h4 className="resume-block-title">Education</h4>
              <div className="resume-exp-item">
                <div className="resume-exp-headline">
                  <span className="resume-exp-role">Bachelor of Visual Arts (BVA), Government Fine Art College, Dharwad</span>
                  <span className="resume-exp-duration">Jan 2020 – Aug 2024</span>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="resume-modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Close Preview
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                download="Shreya_Hegde_Resume_2026.pdf"
              >
                <Download size={15} style={{ marginRight: '6px' }} />
                Download Resume (PDF)
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
