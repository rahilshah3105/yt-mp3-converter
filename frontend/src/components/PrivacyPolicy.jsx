import React from 'react';
import { Shield, Cookie, Clock, Lock, Heart } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="privacy-policy-container">
      <header className="privacy-header">
        <div className="privacy-title-group">
          <Shield className="privacy-icon animate-pulse" />
          <h1>Privacy Policy</h1>
        </div>
        <p className="privacy-subtitle">
          Last Updated: June 2026. Your privacy and trust are extremely important to us.
        </p>
      </header>

      <div className="privacy-content">
        {/* Section 1: Overview */}
        <section className="privacy-section">
          <h2>
            <Lock className="section-icon" /> 1. Service Overview
          </h2>
          <p>
            Welcome to <strong>YTMint</strong>. We provide a web-based conversion utility. The video URL conversion to MP3 format is processed dynamically on our backend servers.
          </p>
          <p style={{ marginTop: '10px' }}>
            We **do not** store your downloaded audio files permanently on our server. Converted files are held temporarily in storage for you to retrieve, and are automatically deleted by a cleanup process shortly after completion. We do not maintain logs linking converted URLs to user IP addresses.
          </p>
        </section>

        {/* Section 2: Cookies & Google AdSense */}
        <section className="privacy-section">
          <h2>
            <Cookie className="section-icon" /> 2. Cookies & Advertising
          </h2>
          <p>
            We use Google AdSense to serve advertisements on our platform. Google and other third-party vendors use cookies to serve ads based on your visits to this and other websites.
          </p>
          <ul className="privacy-list">
            <li>
              Google's use of advertising cookies allows it and its partners to serve personalized ads to you based on your browsing behavior.
            </li>
            <li>
              You can opt out of personalized advertising by visiting the <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> page.
            </li>
            <li>
              Alternatively, you can opt out of third-party vendors' cookies for personalized advertising by visiting <a href="https://www.aboutads.info/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.
            </li>
          </ul>
        </section>

        {/* Section 3: Data Safety */}
        <section className="privacy-section">
          <h2>
            <Clock className="section-icon" /> 3. Data Retention
          </h2>
          <p>
            Because YTMint is a free utility, there is no account registration. We do not ask for, collect, or store any personal identifiers, email addresses, or payment credentials. Your usage is anonymous.
          </p>
        </section>

        {/* Section 4: Consent */}
        <section className="privacy-section">
          <h2>4. Consent</h2>
          <p>
            By using YTMint, you hereby consent to our Privacy Policy and agree to its terms and conditions.
          </p>
        </section>
      </div>

      {/* Made with Love Badge */}
      <div className="india-badge-wrapper">
        <div className="india-badge">
          <span>Made with</span>
          <Heart className="heart-icon animate-pulse" />
          <span>in India</span>
        </div>
      </div>
    </div>
  );
}
