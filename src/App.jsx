import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EnquiryForm from './components/EnquiryForm';
import Services from './components/Services';
import './index.css';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />

      {/* Services Section */}
      <Services />
      
      {/* Floating Form */}
      <EnquiryForm />
      
      {/* Dummy Footer for spacing */}
      <div style={{ backgroundColor: '#0b1120', padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
        <p>© 2026 TransNova Logistics. All rights reserved.</p>
      </div>
    </div>
  );
}

export default App;