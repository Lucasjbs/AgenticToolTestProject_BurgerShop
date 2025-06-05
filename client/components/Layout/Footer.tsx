function Footer() {
  return (
    <>
      <footer className="modern-footer">
        {/* Decorative top border */}
        <div className="footer-top-accent"></div>
        
        <div className="footer-container">
          <div className="footer-grid">
            
            {/* Contact Info Section */}
            <div className="footer-section">
              <div className="section-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>Visit Us</h3>
              <div className="info-card">
                <p className="address">1234 Burger Street</p>
                <p className="location">Burgertown, AA, 12345</p>
                <p className="phone">+1 (555) 555-5555</p>
              </div>
            </div>

            {/* Hours Section */}
            <div className="footer-section">
              <div className="section-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
              </div>
              <h3>Hours</h3>
              <div className="info-card hours-grid">
                <div className="hour-row">
                  <span className="day">Mon-Fri</span>
                  <span className="time">11am-9pm</span>
                </div>
                <div className="hour-row">
                  <span className="day">Saturday</span>
                  <span className="time">11am-10pm</span>
                </div>
                <div className="hour-row">
                  <span className="day">Sunday</span>
                  <span className="time">2pm-8pm</span>
                </div>
              </div>
            </div>

            {/* Social Section */}
            <div className="footer-section">
              <div className="section-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </div>
              <h3>Follow Us</h3>
              <div className="info-card">
                <div className="social-grid">
                  <a href="#" className="social-btn facebook">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                    <span>Facebook</span>
                  </a>
                  <a href="#" className="social-btn instagram">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                    <span>Instagram</span>
                  </a>
                  <a href="#" className="social-btn pinterest">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M9 12l2 2 4-4"/>
                    </svg>
                    <span>Pinterest</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <div className="brand-footer">
              <div className="footer-logo">
                <div className="logo-circle">🍔</div>
                <span className="footer-brand-name">The Burger Shop</span>
              </div>
              <p className="footer-tagline">Crafting premium burgers since 2020</p>
            </div>
            <div className="footer-legal">
              <p>&copy; 2024 The Burger Shop. All rights reserved.</p>
              <div className="legal-links">
                <a href="#">Privacy Policy</a>
                <span>•</span>
                <a href="#">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer