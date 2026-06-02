import { Link } from 'react-router-dom'
import React, { useState } from 'react';
import Navbar from '../components/Navbar'
import './ContactPage.css'

const ContactPage = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
    }, 2000);
  };

  return (
    <div className="skyline-body">
      
      {/* Bootstrap CSS Link included for preview reliability */}

      {}
       <Navbar />
      

      {}
      <header className="contact-hero">
        <div className="container px-lg-5 text-center text-lg-start">
          <div className="row">
            <div className="col-lg-7">
              <span className="hero-badge">Direct From Coimbatore</span>
              <h1 className="hero-title">Global Support <br /><span>For Our Partners.</span></h1>
              <p className="lead mt-3 opacity-75">Connect with the Skyline export desk for inquiries regarding bulk coconut products and international logistics.</p>
            </div>
          </div>
        </div>
      </header>

      {}
      <main className="container contact-wrapper">
        <div className="row g-4 px-lg-5">
          {/* Contact Form Column */}
          <div className="col-lg-7">
            <div className="contact-card">
              <h2 className="h5 fw-bold mb-4 text-uppercase tracking-wider">Send an Inquiry</h2>
              
              {formStatus === 'success' ? (
                <div className="alert alert-success py-4 text-center border-0 shadow-sm">
                  <i className="fas fa-check-circle fs-1 mb-3"></i>
                  <h4 className="fw-bold">Inquiry Sent!</h4>
                  <p className="mb-0">Our team in Coimbatore will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input type="text" className="form-control-sky w-100" placeholder="e.g. John Smith" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email Address</label>
                      <input type="email" className="form-control-sky w-100" placeholder="john@company.com" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Inquiry Type</label>
                      <select className="form-control-sky w-100">
                        <option>Bulk Fresh Coconut Order</option>
                        <option>Coco Peat / Husk Inquiry</option>
                        <option>Shipping & Logistics</option>
                        <option>Partnership Opportunities</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Message Details</label>
                      <textarea className="form-control-sky w-100" rows="4" placeholder="How can we assist your business?" required></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn-submit-sky" disabled={formStatus === 'sending'}>
                        {formStatus === 'sending' ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Processing...
                          </>
                        ) : 'Submit Export Inquiry'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {}
          <div className="col-lg-5">
            <div className="ps-lg-4">
              <div className="info-box">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-light p-3 rounded-circle text-success">
                    <i className="fas fa-user-tie fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-uppercase small">Founder</h6>
                    <p className="mb-0 fw-bold text-dark">Arthie</p>
                  </div>
                </div>
              </div>

              <div className="info-box">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-light p-3 rounded-circle text-success">
                    <i className="fas fa-map-marker-alt fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-uppercase small">Headquarters</h6>
                    <p className="mb-0 text-muted small">11/4, Pooja Garden, Indira Nagar, <br />Civil Aerodrome Post, Coimbatore - 641014</p>
                  </div>
                </div>
              </div>

              <div className="info-box">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-light p-3 rounded-circle text-success">
                    <i className="fas fa-globe-americas fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-uppercase small">Export Reach</h6>
                    <p className="mb-0 text-muted small">Global Supply Chain Operations</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 p-2">
                <h6 className="fw-bold text-uppercase small tracking-widest mb-3">Connect Globally</h6>
                <div className="d-flex gap-4">
                  <a href="#" className="text-secondary fs-5"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#" className="text-secondary fs-5"><i className="fab fa-instagram"></i></a>
                  <a href="#" className="text-secondary fs-5"><i className="fab fa-whatsapp"></i></a>
                  <a href="#" className="text-secondary fs-5"><i className="far fa-envelope"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {}
      <footer className="skyline-footer">
        <div className="container px-lg-5">
          <div className="row">
            <div className="col-md-6 mb-4 mb-md-0">
              <h4 className="footer-title">Skyline Enterprises</h4>
              <p className="small pe-md-5 opacity-75">
                Superior coconut quality for the global market. Leading the supply chain from Coimbatore to the world with sustainable agricultural solutions.
              </p>
            </div>
            <div className="col-md-3 mb-4 mb-md-0">
              <h4 className="footer-title">Products</h4>
              <ul className="list-unstyled small opacity-75">
                <li><a href="#" className="text-decoration-none text-reset">Fresh Coconut</a></li>
                <li><a href="#" className="text-decoration-none text-reset">Dried Coconut</a></li>
                <li><a href="#" className="text-decoration-none text-reset">Coco Peat</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h4 className="footer-title">Support</h4>
              <ul className="list-unstyled small opacity-75">
                <li><a href="#" className="text-decoration-none text-reset">Export Guidelines</a></li>
                <li><a href="#" className="text-decoration-none text-reset">Terms of Service</a></li>
                <li><a href="#" className="text-decoration-none text-reset">Quality Control</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-5 pt-4 border-top border-secondary text-center small opacity-50">
            <p>© 2026 Skyline Enterprises. All Rights Reserved. Fully Responsive Premium Design.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;