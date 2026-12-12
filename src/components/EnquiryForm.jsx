import { useState } from 'react';
import { Ship, MapPin, Package, Mail, ArrowRight, AlertTriangle } from 'lucide-react';
import './EnquiryForm.css';

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    shipmentType: '',
    from: '',
    to: '',
    weight: '',
    email: ''
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    let newErrors = {};
    
    if (!formData.shipmentType) newErrors.shipmentType = 'Required';
    if (!formData.from) newErrors.from = 'Required';
    if (!formData.to) newErrors.to = 'Required';
    if (!formData.weight) newErrors.weight = 'Required';
    
    if (!formData.email) {
      newErrors.email = 'Please enter a valid email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents real submission
    if (validate()) {
      setIsSuccess(true);
      setFormData({ shipmentType: '', from: '', to: '', weight: '', email: '' }); // Reset
      setTimeout(() => setIsSuccess(false), 5000); // Hide success after 5s
    }
  };

  return (
    <div className="enquiry-wrapper" id="enquiry">
      <div className="enquiry-card">
        
        {/* Left Side - Text */}
        <div className="enquiry-header">
          <div className="blue-accent-line"></div>
          <h2>Freight Enquiry</h2>
          <p>Get a quick quote for your shipment</p>
        </div>

        {/* Right Side - Form */}
        <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
          
          {/* Shipment Type */}
          <div className="input-group">
            <label>Shipment Type *</label>
            <div className={`input-wrapper ${errors.shipmentType ? 'has-error' : ''}`}>
              <Ship size={18} className="input-icon" />
              <select name="shipmentType" value={formData.shipmentType} onChange={handleChange}>
                <option value="">Select Type</option>
                <option value="sea">Sea Freight</option>
                <option value="air">Air Freight</option>
                <option value="road">Road Freight</option>
              </select>
            </div>
          </div>

          {/* From Location */}
          <div className="input-group">
            <label>From *</label>
            <div className={`input-wrapper ${errors.from ? 'has-error' : ''}`}>
              <MapPin size={18} className="input-icon" />
              <input type="text" name="from" placeholder="New York, USA" value={formData.from} onChange={handleChange} />
            </div>
          </div>

          {/* To Location */}
          <div className="input-group">
            <label>To *</label>
            <div className={`input-wrapper ${errors.to ? 'has-error' : ''}`}>
              <MapPin size={18} className="input-icon" />
              <input type="text" name="to" placeholder="London, UK" value={formData.to} onChange={handleChange} />
            </div>
          </div>

          {/* Weight */}
          <div className="input-group">
            <label>Cargo Weight (kg) *</label>
            <div className={`input-wrapper ${errors.weight ? 'has-error' : ''}`}>
              <Package size={18} className="input-icon" />
              <input type="number" name="weight" placeholder="1000" value={formData.weight} onChange={handleChange} />
            </div>
          </div>

          {/* Email - This one specifically matches the error state in your design */}
          <div className="input-group email-group">
            <label>Email Address *</label>
            <div className={`input-wrapper ${errors.email ? 'has-error' : ''}`}>
              <Mail size={18} className="input-icon" />
              <input type="email" name="email" placeholder="john@company.com" value={formData.email} onChange={handleChange} />
            </div>
            {errors.email && (
              <div className="error-message">
                <AlertTriangle size={14} /> {errors.email}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="input-group submit-group">
            <button type="submit" className="btn-submit">
              Get Quote <ArrowRight size={18} />
            </button>
          </div>
        </form>

        {/* Success Message Overlay */}
        {isSuccess && (
          <div className="success-overlay">
            <h3>Enquiry Sent!</h3>
            <p>We will get back to you shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnquiryForm;