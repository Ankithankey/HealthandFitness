import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import '../Styles/reset.css';
import '../Styles/utils.css';
import '../Styles/layout.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-about">
                        <div className="footer-logo">Healthy World</div>
                        <p>
                            Your trusted source for evidence-based health and fitness information.
                            We believe in a balanced approach to wellness that nurtures both body and mind.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="social-link">
                                <Twitter     size={18} />
                            </a>
                            {/* <a href="#" className="social-link">
                                <Instagram size={18} />
                            </a> */}
                            {/* <a href="#" className="social-link">
                                <Youtube size={18} />
                            </a> */}
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <ul className="footer-link-list">
                            <li><Link to="/" className="footer-link">Home</Link></li>
                            <li><Link to="/about" className="footer-link">About Us</Link></li>
                            <li><Link to="/contact" className="footer-link">Contact</Link></li>
                            <li><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Categories</h3>
                        <ul className="footer-link-list">
                            <li><Link to="/category/nutrition" className="footer-link">Nutrition</Link></li>
                            <li><Link to="/category/workouts" className="footer-link">Workouts</Link></li>
                            <li><Link to="/category/mental-health" className="footer-link">Mental Health</Link></li>
                            <li><Link to="/category/wellness" className="footer-link">Wellness</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Newsletter</h3>
                        <p>Subscribe to our newsletter for the latest updates on health and fitness.</p>
                        <form className="newsletter-form mt-2">
                            <input type="email" placeholder="Your email address" className="form-input" />
                            <button type="submit" className="btn btn-primary mt-1">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="copyright">
                    <p>&copy; {new Date().getFullYear()} HealthyWorld. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
