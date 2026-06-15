import Navbar from '../components/Navbar'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { SlidersHorizontal } from "lucide-react"
export default function ProductsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const sort = queryParams.get("sort");
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState([]);
  useEffect(() => {

    axios.get('http://localhost:5000/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);
  const [search, setSearch] = useState('')

  let filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // PRICE LOW → HIGH
  if (sort === "price-low-high") {

    filteredProducts.sort(
      (a, b) => Number(a.price) - Number(b.price)
    );

  }

  // PRICE HIGH → LOW
  if (sort === "price-high-low") {

    filteredProducts.sort(
      (a, b) => Number(b.price) - Number(a.price)
    );

  }

  // RATING HIGH → LOW
  if (sort === "rating-high-low") {

    filteredProducts.sort(
      (a, b) =>
        Number(b.averageRating || 0) -
        Number(a.averageRating || 0)
    );

  }

  // RATING LOW → HIGH
  if (sort === "rating-low-high") {

    filteredProducts.sort(
      (a, b) =>
        Number(a.averageRating || 0) -
        Number(b.averageRating || 0)
    );

  }


  return (
    <div style={{ background: '#fafaf9', minHeight: '100vh' }}>
      {/* Navbar */}
      <Navbar />

      {/* Hero Banner */}
      <section
        style={{
          height: '45vh',
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(Images/productimage.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          padding: '2rem'
        }}
      >
        <div>
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: 900,
              marginBottom: '1rem'
            }}
          >
            Our Export Products
          </h1>

          <p style={{ fontSize: '1.1rem', maxWidth: '700px' }}>
            Explore premium agricultural products sourced directly from trusted farms across South India.
          </p>
        </div>
      </section>

      {/* Search */}
      <div style={{ padding: '3rem 5% 1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            maxWidth: '500px',
            padding: '1rem',
            borderRadius: '10px',
            border: '1px solid #d6d3d1',
            outline: 'none',
            fontSize: '1rem'
          }}
        />

        {/* FILTER BUTTON */}
        <div style={{ position: 'relative' }}>

          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              padding: '10px',
              borderRadius: '10px',
              border: '1px solid #d6d3d1',
              background: 'white',
              cursor: 'pointer'

            }}
          >
            <SlidersHorizontal size={20} />
          </button>

          {/* DROPDOWN */}
          {isOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '120%',
                background: 'white',
                border: '1px solid #ddd',
                borderRadius: '10px',
                width: '200px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                zIndex: 999
              }}
            >
              {[
                ['price-low-high', 'Price: Low → High'],
                ['price-high-low', 'Price: High → Low'],
                ['rating-high-low', 'Rating: High → Low'],
                ['rating-low-high', 'Rating: Low → High']
              ].map(([value, label]) => (
                <div
                  key={value}
                  onClick={() => {
                    navigate(`/products?sort=${value}`)
                    setIsOpen(false)
                  }}
                  style={{
                    padding: '10px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #eee'
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
          )}

        </div>

      </div>


      {/* Product Grid */}
      <section
        style={{
          padding: '2rem 5% 5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,300px)',
          justifyContent: 'center',
          gap: '2rem'
        }}
      >

        {filteredProducts.length === 0 && (
          <p className="text-center text-xl font-bold py-10 text-gray-600">
            No related products found.
          </p>
        )}

        {filteredProducts.map((product, index) => (
          <div
            key={index}
            style={{
              background: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
              transition: '0.3s'
            }}
          >
            <img
              src={`http://localhost:5000/${product.images[0] || 'uploads/default-product.jpg'}`} alt={product.name}
              className='card-img'
              style={{
                width: '100%',
                height: '280px',
                objectFit: 'cover'
              }}
            />
            {
              product.stocks === 0 ? (

                <p className="text-red-600 font-black">
                  Out Of Stock
                </p>

              ) : product.stocks < 5 ? (

                <p className="text-orange-500 font-black">
                  Only {product.stocks} left
                </p>

              ) : null
            }

            <div style={{ paddingLeft: '1.5rem',paddingRight:'1.5rem',paddingBottom:'1rem' }}>
              <h3
                style={{
                  color: '#14532d',
                  fontSize: '1.5rem',
                  marginBottom: '0.75rem',
                  marginTop:'0.50rem'
                }}
              >
                {product.name}
              </h3>

              <p style={{ color: '#57534e', marginBottom: '1rem', maxHeight:'13vh', minHeight:'13vh', overflow:'hidden'}}>
                {product.description}
              </p>
              <button
                className="btn btn-success" style={{alignItems:'baseline'}}
                onClick={() => navigate(`/ViewProduct/${product.id}`)}
              >
                View Details
              </button>

            </div>
          </div>
        ))}
      </section>
    </div>
  )
}