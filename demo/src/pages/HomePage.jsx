import { Link } from 'react-router-dom'
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import './HomePage.css'
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {

    axios.get('http://localhost:5000/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);
  const navigate = useNavigate();

  return (
    <>

      <div className="app-container">
        {/* Navigation */}
        <Navbar />

        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="hero-bg">
            <img
              src="Images/homeimage.png"
              alt="Coconut plantation"
            />
          </div>
          <div className="hero-content">
            <span className="badge">International Export</span>
            <h1>
              Superior Coconut Quality for the <span>Global Market.</span>
            </h1>
            <p>
              Skyline Enterprises: Leading the supply chain from Coimbatore to the world with premium agricultural solutions.
            </p>
          </div>
        </section>

        {/* Categories Section */}
        <section id="products" className="products">
          <div className="section-header">
            <h2>Our Core Export Categories</h2>
            <div className="underline"></div>
          </div>

          <div className="grid">
            {products.map((cat, i) => (
              <div key={i} className="card border-light">
                <img
                  src={`http://localhost:5000/${cat.images?.[0]}`}
                  alt={cat.name}
                  className="card-img"
                />
                <div className="card-body">
                  <h3>{cat.name}</h3>
                  <p>{cat.items}</p>
                  <button className="btn btn-success" onClick={() => navigate(`/ViewProduct/${cat.id}`)}>View Specs →</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Secondary Info / Call to Action */}
        <section style={{ backgroundColor: '#f1f5f9', padding: '5rem 5%', textAlign: 'center' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>Sustainable Agriculture Solutions</h2>
            <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '2rem' }}>
              We pride ourselves on our organic inputs and high-standard processing methods that ensure
              the best quality reaches our international partners.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn-export" style={{ padding: '1rem 2rem' }}>Download Catalog</button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer>
          <div className="footer-grid">
            <div className="footer-col">
              <h4 style={{ color: 'var(--accent)', fontWeight: 900 }}>SKYLINE</h4>
              <p>Founder: Arthie</p>
              <p>Coimbatore, Tamil Nadu, India</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <p>Coconut Specs</p>
              <p>Export Terms</p>
              <p>Sustainability</p>
            </div>
            <div className="footer-col">
              <h4>Contact Us</h4>
              <p>11/4, Pooja Garden, Indira Nagar</p>
              <p>Civil Aerodrome Post, 641014</p>
              <p>Email: exports@skyline.in</p>
            </div>
          </div>
          <div className="copyright">
            © 2026 Skyline Enterprises. Fully Responsive Premium Design.
          </div>
        </footer>
      </div>
    </>
  );
}

