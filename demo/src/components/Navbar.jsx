import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

export default function Navbar() {

  const [sortOption, setSortOption] = useState('');
  const [isOpen, setIsOpen] = useState(false)

  const navigate = useNavigate();
    const location = useLocation();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  return (
    <nav
      className="relative sticky top-0 z-[9999] bg-white border-b border-gray-200 shadow-[0_2px_10px_rgba(0,0,0,0.05)] font-sans"
    >

      <div className="flex justify-between items-center px-[5%] py-4">

        {/* Logo */}
        <h2
          style={{
            color: '#14532d',
            fontWeight: '900',
            letterSpacing: '-1px',
            fontSize: '1.8rem',
            margin: 0,
            fontFamily: 'Arial, sans-serif'
          }}
        >
          SKYLINE
        </h2>

        {/* Right Section */}
        <div className="flex items-center gap-6">

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">

            {[
              ['/', 'Home'],
              ['/products', 'Products'],
              ['/logistics', 'Logistics'],
              ['/contact', 'Contact'],
            ].map(([path, label]) => (

              <Link
                key={path}
                to={path}
                style={{
                  textDecoration: 'none',
                  color: '#1c1917',
                  fontWeight: '700',
                  fontSize: '1rem',
                  fontFamily: 'Arial, sans-serif'
                }}
              >
                {label}
              </Link>

            ))}

          </div>

          {/* CART BUTTON → NAVIGATE ONLY */}
          <button
            onClick={() => navigate("/cart", {
  state: { background: location }
})}
            className="
              relative p-2 rounded-full
              hover:bg-emerald-50
              transition
            "
          >
            <ShoppingCart
              size={24}
              className="text-emerald-800"
            />

            <span
              className="
                absolute -top-1 -right-1
                bg-emerald-600 text-white
                text-[10px] font-bold
                w-5 h-5 rounded-full
                flex items-center justify-center
              "
            >
              {currentUser?.cart?.length || 0}
            </span>
          </button>

          {/* Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-stone-800 hover:bg-stone-100 rounded-md transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

        </div>

      </div>

      {/* Dropdown Menu */}
      {isOpen && (

        <div
          className="
            absolute top-full bg-emerald-100
            border-t border-b border-stone-200
            py-3 flex flex-col gap-4
            md:w-[280px]
            md:right-[0.1%]
            md:border-l
            md:rounded-b-xl
            shadow-xl
          "
        >

          {[
            ['/', 'Home'],
            ['/products', 'Products'],
            ['/logistics', 'Logistics'],
            ['/contact', 'Contact'],
            ['/login', 'Log in'],
            ['/dashboard', 'Profile']
          ].map(([path, label]) => (

            <Link
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              style={{
                textDecoration: 'none',
                color: '#1c1917',
                fontWeight: '700',
                fontSize: '1rem',
                fontFamily: 'Arial, sans-serif'
              }}
              className="hover:bg-stone-100/50 px-3 py-2 rounded-lg transition"
            >
              {label}
            </Link>

          ))}

        

        </div>

      )}

    </nav>
  )
}