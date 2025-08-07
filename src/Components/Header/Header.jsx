import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Activity } from 'lucide-react';
import '../Styles/layout.css';
import '../Styles/utils.css';
import '../Styles/reset.css';

function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="header">
            <div className="container header-container">
                <Link to="/" className="logo">
                    <Activity size={24} />Healthy<span>World</span>
                </Link>

                <nav className="nav">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/category/nutrition" className="nav-link">Nutrition</Link>
                    <Link to="/category/workouts" className="nav-link">Workouts</Link>
                    <Link to="/category/mental-health" className="nav-link">Mental Health</Link>
                    <Link to="/category/wellness" className="nav-link">Wellness</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </nav>

                <button className="mobile-nav-toggle" onClick={toggleMobileMenu}>
                    <Menu size={24} />
                </button>
            </div>

            <div className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
                <button className="mobile-nav-close" onClick={toggleMobileMenu}>
                    <X size={24} />
                </button>

                <div className="mobile-nav-links">
                    <Link to="/" className="mobile-nav-link">Home</Link>
                    <Link to="/category/nutrition" className="mobile-nav-link">Nutrition</Link>
                    <Link to="/category/workouts" className="mobile-nav-link">Workouts</Link>
                    <Link to="/category/mental-health" className="mobile-nav-link">Mental Health</Link>
                    <Link to="/category/wellness" className="mobile-nav-link">Wellness</Link>
                    <Link to="/about" className="mobile-nav-link">About</Link>
                    <Link to="/contact" className="mobile-nav-link">Contact</Link>
                </div>
            </div>
        </header>
    );
}

export default Header;
