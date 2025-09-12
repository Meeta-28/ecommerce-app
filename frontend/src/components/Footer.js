import React from "react";

const IconTwitter = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.46 6c-.77.35-1.6.58-2.46.69A4.28 4.28 0 0 0 21.86 4a8.49 8.49 0 0 1-2.71 1.05 4.26 4.26 0 0 0-7.27 3.9 12.1 12.1 0 0 1-8.73-4.45 4.26 4.26 0 0 0 1.32 5.69 4.23 4.23 0 0 1-1.93-.53 4.26 4.26 0 0 0 3.42 4.18 4.3 4.3 0 0 1-1.92.07 4.27 4.27 0 0 0 3.98 2.96A8.54 8.54 0 0 1 2 19.54 12.05 12.05 0 0 0 8.55 21.46c7.86 0 12.16-6.51 12.16-12.16v-.56A8.7 8.7 0 0 0 24 6.3a8.46 8.46 0 0 1-1.54.7z"/></svg>
);
const IconFacebook = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.89v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.9h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>
);
const IconYouTube = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2s-.2-1.6-.8-2.3c-.8-.8-1.7-.8-2.1-.9C17.1 2.7 12 2.7 12 2.7h0s-5.1 0-8.6.3c-.5 0-1.4.1-2.1.9-.6.7-.8 2.3-.8 2.3S0 8.1 0 10v1.9c0 1.9.2 3.8.2 3.8s.2 1.6.8 2.3c.8.8 1.9.8 2.4.9 1.7.2 7.6.3 7.6.3s5.1 0 8.6-.3c.4 0 1.3-.1 2.1-.9.6-.7.8-2.3.8-2.3s.2-1.9.2-3.8V10c0-1.9-.2-3.8-.2-3.8zM9.6 14.7V7.9l6.4 3.4-6.4 3.4z"/></svg>
);

const Footer = () => (
  <footer className="footer">
    <div className="footer-grid">
      <div>
        <h4>ShopSphere</h4>
        <p>Inspired by the best of Amazon & Myntra—clean lines, fast flows, premium feel.</p>
        <div className="f-icons">
          <a className="icon" href="#" aria-label="Twitter"><IconTwitter/></a>
          <a className="icon" href="#" aria-label="Facebook"><IconFacebook/></a>
          <a className="icon" href="#" aria-label="YouTube"><IconYouTube/></a>
        </div>
      </div>
      <div><h5>Shop</h5><ul><li><a href="#products">All Products</a></li><li><a href="#">Deals</a></li><li><a href="#">New In</a></li></ul></div>
      <div><h5>Help</h5><ul><li><a href="#">Payments</a></li><li><a href="#">Shipping</a></li><li><a href="#">Returns</a></li></ul></div>
      <div><h5>Policy</h5><ul><li><a href="#">Return Policy</a></li><li><a href="#">Terms of Use</a></li><li><a href="#">Privacy</a></li></ul></div>
    </div>
    <div className="f-bottom">© {new Date().getFullYear()} ShopSphere • All rights reserved</div>
  </footer>
);

export default Footer;
