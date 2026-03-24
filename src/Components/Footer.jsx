import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* Brand / About */}
          <div className="col-md-3 mb-4">
            <h5>Jewelry Haven</h5>
            <p>
              Discover timeless elegance with our handcrafted necklaces, rings,
              and accessories designed to make every moment special.
            </p>
          </div>

          {/* Shop Links */}
          <div className="col-md-3 mb-4">
            <h5>Shop</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Necklaces</a></li>
              <li><a href="#" className="text-light text-decoration-none">Rings</a></li>
              <li><a href="#" className="text-light text-decoration-none">Bracelets</a></li>
              <li><a href="#" className="text-light text-decoration-none">Earrings</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="col-md-3 mb-4">
            <h5>Customer Care</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Contact Us</a></li>
              <li><a href="#" className="text-light text-decoration-none">FAQs</a></li>
              <li><a href="#" className="text-light text-decoration-none">Shipping & Returns</a></li>
              <li><a href="#" className="text-light text-decoration-none">Care Guide</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-3 mb-4">
            <h5>Follow Us</h5>
            <p>Stay connected for latest collections and offers.</p>
            <div>
              <a href="#" className="text-light me-3">Facebook</a><br />
              <a href="#" className="text-light me-3">Instagram</a><br />
              <a href="#" className="text-light me-3">Twitter</a><br />
              <a href="#" className="text-light">Pinterest</a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center pt-3 border-top">
          <small>© 2026 Jewelry Haven. All Rights Reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;