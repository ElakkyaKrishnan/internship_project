import React, { useState } from 'react';
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import './LogisticsPage.css'


export default function LogisticsPage() {
  return (
    <div className="skyline-wrapper">
      {/* Bootstrap Link */}
      

      {}
    {/* Navbar */}
          <Navbar />

      {}
      <header className="hero-logistics">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="status-badge">Export Operations Live</div>
              <h1 className="display-4 fw-bold mb-4">Farm to Port: Seamless Global <span style={{ color: '#fbbf24' }}>Coconut Supply</span></h1>
              <p className="lead mb-5 opacity-90">Skyline Enterprises manages the complete end-to-end logistics from our processing units in Coimbatore to major international hubs, ensuring freshness and quality at every mile.</p>
              <div className="d-flex gap-3 flex-wrap">
                <button className="btn btn-skyline-primary btn-lg">Track Shipment</button>
                <button className="btn btn-skyline-outline btn-lg">Download Export PDF</button>
              </div>
            </div>
            <div className="col-lg-5 d-none d-lg-block">
                {/* Visual Data Representation */}
                <div className="card bg-white p-4 rounded-4 shadow-lg text-dark border-0">
                    <h5 className="fw-bold mb-3">Live Fleet Stats</h5>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">In Transit (Global)</span>
                        <span className="fw-bold">12 Ships</span>
                    </div>
                    <div className="progress mb-4" style={{height: '8px'}}>
                        <div className="progress-bar bg-success" style={{width: '75%'}}></div>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Port Handling</span>
                        <span className="fw-bold">4 Hubs</span>
                    </div>
                    <div className="progress" style={{height: '8px'}}>
                        <div className="progress-bar bg-warning" style={{width: '45%'}}></div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </header>

      {}
      <section className="py-5">
        <div className="container py-5">
          <div className="row mb-5">
            <div className="col-lg-6">
              <h2 className="fw-bold">Our Logistics Capabilities</h2>
              <div style={{ height: '4px', width: '60px', background: '#eab308', marginTop: '15px' }}></div>
            </div>
            <div className="col-lg-6 text-lg-end">
              <p className="text-muted mt-3">We specialize in refrigerated and bulk transport for all types of coconut products, maintaining specific temperature and humidity standards.</p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card service-card p-4">
                <div className="icon-box">📦</div>
                <h4 className="fw-bold">Premium Packaging</h4>
                <p className="text-muted">Customized export-quality crating and bags to prevent moisture damage during long sea voyages.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card service-card p-4">
                <div className="icon-box">🚢</div>
                <h4 className="fw-bold">Sea Freight</h4>
                <p className="text-muted">Partnered with major liners (Maersk, MSC) for priority loading at Tuticorin and Kochi ports.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card service-card p-4">
                <div className="icon-box">📜</div>
                <h4 className="fw-bold">Customs Handling</h4>
                <p className="text-muted">Full documentation support including Phyto-sanitary certificates and Certificate of Origin.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="bg-white py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <img 
                src="Images/Logistics Coco.png" 
                className="img-fluid rounded-4 shadow" 
                alt="Logistics Flow" 
              />
            </div>
            <div className="col-lg-5 offset-lg-1">
              <h2 className="fw-bold mb-5">The Supply Chain Journey</h2>
              
              <div className="timeline-step">
                <h5 className="fw-bold">Procurement & Sorting</h5>
                <p className="text-muted small">Coconuts are sourced from organic farms and graded at our Coimbatore facility.</p>
              </div>

              <div className="timeline-step">
                <h5 className="fw-bold">Quality Inspection</h5>
                <p className="text-muted small">Rigorous checks for moisture, weight, and shell integrity by our QC experts.</p>
              </div>

              <div className="timeline-step">
                <h5 className="fw-bold">Transit to Port</h5>
                <p className="text-muted small">Secure trucking to regional ports using GPS-enabled fleet management.</p>
              </div>

              <div className="timeline-step">
                <h5 className="fw-bold">Global Delivery</h5>
                <p className="text-muted small">Final delivery to warehouses in Middle East, Europe, and Americas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="py-5" style={{ background: '#f5f5f4' }}>
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="tracking-widget">
                <h3 className="fw-bold mb-4">Request Freight Inquiry</h3>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="small text-muted mb-2">Destination Port</label>
                    <input type="text" className="form-control form-control-skyline" placeholder="e.g. Jebel Ali, Dubai" />
                  </div>
                  <div className="col-md-6">
                    <label className="small text-muted mb-2">Product Category</label>
                    <select className="form-select form-control-skyline">
                      <option>Fresh Green Coconuts</option>
                      <option>Desiccated Powder</option>
                      <option>Coco Peat Bricks</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="small text-muted mb-2">Quantity (MT)</label>
                    <input type="number" className="form-control form-control-skyline" placeholder="0.00" />
                  </div>
                  <div className="col-md-6">
                    <label className="small text-muted mb-2">Expected Delivery</label>
                    <input type="date" className="form-control form-control-skyline" />
                  </div>
                  <div className="col-12 mt-4">
                    <button className="btn btn-skyline-primary w-100">Calculate Estimated Freight</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="p-4 bg-white rounded-4 h-100 shadow-sm">
                <h4 className="fw-bold mb-4">Why Partner With Us?</h4>
                <ul className="list-unstyled">
                  <li className="mb-4 d-flex align-items-start">
                    <span className="badge bg-success-subtle text-success me-3 p-2">✓</span>
                    <div>
                      <h6 className="fw-bold mb-1">Direct from Source</h6>
                      <p className="small text-muted mb-0">Eliminate middle-man delays with our integrated supply chain.</p>
                    </div>
                  </li>
                  <li className="mb-4 d-flex align-items-start">
                    <span className="badge bg-success-subtle text-success me-3 p-2">✓</span>
                    <div>
                      <h6 className="fw-bold mb-1">24/7 Monitoring</h6>
                      <p className="small text-muted mb-0">Our operations team monitors shipments across all time zones.</p>
                    </div>
                  </li>
                  <li className="mb-4 d-flex align-items-start">
                    <span className="badge bg-success-subtle text-success me-3 p-2">✓</span>
                    <div>
                      <h6 className="fw-bold mb-1">Eco-Friendly Shipping</h6>
                      <p className="small text-muted mb-0">Optimized routes to minimize carbon footprint per metric ton.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <footer className="footer-skyline">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <h3 className="footer-heading">SKYLINE ENTERPRISES</h3>
              <p className="small">Founder: Arthie</p>
              <p className="small">Leading the agricultural export industry from the heart of Coimbatore. Specializing in high-quality coconut products for the international market.</p>
              <div className="d-flex gap-3 mt-4">
                <div className="bg-black rounded-circle" style={{width: '30px', height: '30px'}}><p className='text-center'>𝕏</p>
                </div>
                <div className="bg-black rounded-circle" style={{width: '30px', height: '30px'}}><p className='text-center'>◎</p></div>
                <div className="bg-black rounded-circle" style={{width: '30px', height: '30px'}}><p className='text-center'>𝕗</p></div>
              </div>
            </div>
            <div className="col-md-4 col-lg-2 offset-lg-2">
              <h5 className="footer-heading">Solutions</h5>
              <ul className="list-unstyled small">
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">Supply Chain</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">Warehousing</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">Sea Freight</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">Export Documentation</a></li>
              </ul>
            </div>
            <div className="col-md-4 col-lg-4">
              <h5 className="footer-heading">Headquarters</h5>
              <p className="small mb-1 text-white">Skyline Tower, 11/4, Pooja Garden</p>
              <p className="small mb-1 text-secondary">Indira Nagar, Civil Aerodrome Post</p>
              <p className="small mb-4 text-secondary">Coimbatore, Tamil Nadu 641014</p>
              <p className="small mb-0 text-white fw-bold">Inquiries: +91 98885 98886</p>
            </div>
          </div>
          <div className="border-top border-secondary mt-5 pt-4 text-center">
            <p className="small mb-0">© 2026 Skyline Enterprises Logistics Division. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}