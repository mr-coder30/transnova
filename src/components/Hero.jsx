import { ArrowRight, Play, Globe, Truck, ShieldCheck } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      {/* Background Image & Gradient Overlay */}
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        {/* Top Badge */}
        <div className="hero-badge">
          <span className="dot"></span>
          Global Logistics. Local Care.
        </div>

        {/* Main Headline */}
        <h1 className="hero-title">
          Smarter Freight.<br />
          <span className="highlight">A Faster World.</span>
        </h1>

        {/* Subheadline */}
        <p className="hero-subtitle">
          Reliable, secure and cost-effective freight solutions 
          for businesses of every size.
        </p>

        {/* Action Buttons */}
        <div className="hero-buttons">
          <a href="#enquiry" className="btn-primary">
            Request a Freight Enquiry <ArrowRight size={18} />
          </a>
        </div>

        {/* Statistics Row */}
        <div className="hero-stats">
          <div className="stat-item">
            <Globe className="stat-icon" size={24} />
            <div className="stat-text">
              <h3>150+</h3>
              <p>Countries Served</p>
            </div>
          </div>
          <div className="stat-item">
            <Truck className="stat-icon" size={24} />
            <div className="stat-text">
              <h3>10M+</h3>
              <p>Tons Delivered</p>
            </div>
          </div>
          <div className="stat-item">
            <ShieldCheck className="stat-icon" size={24} />
            <div className="stat-text">
              <h3>99.9%</h3>
              <p>On-Time Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;