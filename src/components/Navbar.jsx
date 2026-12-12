import { useState, useEffect } from 'react';
import { Plane, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Adds a background effect when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      
      {/* LOGO */}
      <div className="nav-logo">
        <Plane className="logo-icon" size={28} />
        <div className="logo-text">
          <h1>TransNova</h1>
          <span>Moving Forward Together</span>
        </div>
      </div>

      {/* DESKTOP LINKS & MOBILE MENU */}
      <div className={`nav-menu-container ${isOpen ? 'open' : ''}`}>
        <ul className="nav-links">
          <li><a href="#home" className="active-link">Home</a></li>
          <li>
            <a href="#services">Services <ChevronDown size={14} /></a>
          </li>
          
          {/* Mobile-only Quote Button */}
          <li className="mobile-quote-btn">
            <a href="#enquiry" className="btn-quote">
              Get a Quote <ArrowRight size={16} />
            </a>
          </li>
        </ul>
      </div>

      {/* DESKTOP RIGHT ACTIONS */}
      <div className="nav-actions">
        <a href="#enquiry" className="btn-quote">
          Get a Quote <ArrowRight size={16} />
        </a>
      </div>

      {/* MOBILE HAMBURGER TOGGLE */}
      <button 
        className="mobile-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </nav>
  );
};

export default Navbar;