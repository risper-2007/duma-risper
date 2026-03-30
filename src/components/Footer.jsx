const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container row p-4">
        {/* Footer Content Sections */}
        <div className="footer-content">
            
          {/* About Section */}
          <div className="footer-section col-md-3 p-4">
            <h4>About</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <p>We are the leading brand in giving you the best skincare products at affordable prices.</p>
              <li><a href="#products">Our Products</a></li>
              <p>Our products are original from the sourecs and we give you the best and nothing but the best.</p>
              <li><a href="#location">Location</a></li>
              <p>We are located at Joburg Mall, second floor, right wing.We also do free delivery country wide.</p>
            </ul>
          </div>

          {/* Support Section */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              
            </ul>
          </div>

          {/* Legal Section */}
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>

          {/* Social Links Section */}
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              
            </div>
          </div>
        </div>
        

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Elvis Designer Watches. All rights reserved.</p>
        </div>
      </div>
      <marquee behavior="scroll" direction="left" className="bg-light text-dark
      ">𝕊𝕡𝕖𝕔𝕚𝕒𝕝 𝕆𝕗𝕗𝕖𝕣𝕤 𝕒𝕟𝕕 𝕌𝕡𝕕𝕒𝕥𝕖𝕤! 𝕔𝕠𝕞𝕖 𝕠𝕟 𝕔𝕠𝕞𝕖 𝕒𝕝𝕝 </marquee>
    </footer>
    
  );
};

export default Footer;