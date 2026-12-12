import { ArrowUpRight } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: 'Ocean Freight',
    description: 'Cost-effective global shipping across major routes.',
    image: 'https://i.pinimg.com/originals/ae/3c/0d/ae3c0d61c360ed92800599f31cb004eb.jpg' // Cargo ship
  },
  {
    id: 2,
    title: 'Air Freight',
    description: 'Speedy delivery for time-sensitive cargo.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=800&auto=format&fit=crop' // Airplane
  },
  {
    id: 3,
    title: 'Road Freight',
    description: 'Flexible transport across regions.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop' // Truck
  },
  {
    id: 4,
    title: 'Warehousing',
    description: 'Secure storage and inventory management.',
    image: 'https://static.vecteezy.com/system/resources/thumbnails/059/555/175/small/large-warehouse-interior-filled-with-neatly-stacked-cardboard-boxes-and-pallets-free-photo.jpg' // Warehouse
  }
];

const Services = () => {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        
        {/* Section Header */}
        <div className="services-header">
          <div className="header-left">
            <div className="blue-accent-line"></div>
            <span className="small-title">Our Services</span>
            <h2>End-to-End Logistics Solutions</h2>
            <p>From port to doorstep, we handle your cargo with care and precision.</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesData.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-img-wrapper">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className="btn-arrow" aria-label={`Learn more about ${service.title}`}>
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;