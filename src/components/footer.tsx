const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-brand">
          <h2 className="brand-title">FASHION</h2>
          <p className="brand-text">
            Complete your style with awesome <br />
            clothes from us.
          </p>

          <div className="social-icons">
            <span>f</span>
            <span>📸</span>
            <span>🐦</span>
            <span>in</span>
          </div>
        </div>

        {/* Company */}
        <div className="footer-links">
          <h4>Company</h4>
          <p>About</p>
          <p>Contact us</p>
          <p>Support</p>
          <p>Careers</p>
        </div>

        {/* Quick Link */}
        <div className="footer-links">
          <h4>Quick Link</h4>
          <p>Share Location</p>
          <p>Orders Tracking</p>
          <p>Size Guide</p>
          <p>FAQs</p>
        </div>

        {/* Legal */}
        <div className="footer-links">
          <h4>Legal</h4>
          <p>Terms & conditions</p>
          <p>Privacy Policy</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
