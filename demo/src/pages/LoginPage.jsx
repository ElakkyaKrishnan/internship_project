import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router-dom";
import Navbar from '../components/Navbar';
import { useLocation } from "react-router-dom";
import {
  User,
  Lock,
  LogIn,
  AlertCircle,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

/**
 * Note: Since this environment uses state-based navigation instead of 
 * react-router-dom, I've implemented the navigation logic using simple 
 * console logs/state as a placeholder for your useNavigate and Link calls.
 */

export default function LoginPage() {
  const [showRegister, setShowRegister] = useState(false);
  const [username, setUsername] = useState("");
  const location = useLocation();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  // Auto-hide notification after 3 seconds
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);
  const handleLogin = async (e) => {

    e.preventDefault();

    setIsLoading(true);

    setStatus(null);

    try {

      const response = await fetch(
        'http://localhost:5000/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: "error",
          message: data.message
        });
        setIsLoading(false);
        return;
      }

      localStorage.setItem(
        "currentUser",
        JSON.stringify(data.user || data)
      );

      {/* localstorage cart to database */ }

      const guestId = localStorage.getItem("guestId");

      const guestCart = JSON.parse(
        localStorage.getItem(`cart_${guestId}`) || "[]"
      );

      if (guestCart.length > 0) {

        // existing DB cart
        const existingCart = data.user.cart || [];

        // merge both carts
        const mergedCart = [...existingCart];

        guestCart.forEach((guestItem) => {

          const existingIndex = mergedCart.findIndex(
            (item) => String(item.id) === String(guestItem.id)
          );

          // PRODUCT EXISTS
          if (existingIndex !== -1) {

            mergedCart[existingIndex].quantity +=
              guestItem.quantity;

          }

          // NEW PRODUCT
          else {

            mergedCart.push(guestItem);

          }

        });

        // UPDATE DATABASE
        await fetch(
          `http://localhost:5000/users/${data.user.id}/cart`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              cart: mergedCart
            })
          }
        );

        // UPDATE LOCAL USER
        const updatedUser = {
          ...data.user,
          cart: mergedCart
        };

        localStorage.setItem(
          "currentUser",
          JSON.stringify(updatedUser)
        );

        // CLEAR GUEST CART
        localStorage.removeItem(`cart_${guestId}`);
      }

      setStatus({
        type: "success",
        message: "Login Successful"
      });

      setTimeout(() => {
        if (location.state?.fromCheckout) {
          navigate("/checkout");
        } else {
          navigate("/dashboard");
        }
      }, 1000);

    } catch (error) {

      console.log(error);

      setStatus({
        type: "error",
        message: "Server Error"
      });

    }

    setIsLoading(false);

  };
  return (
    <>

      {
        showRegister && (

          <div className="mb-4">

            <Link to="/register" className="text-emerald-600 font-bold " >
              Register Here
            </Link>

          </div>

        )
      }
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-900">

        {/* Status Notifications */}
        {status && (
          <div className={`fixed top-6 flex items-center gap-2 px-6 py-3 rounded-full shadow-lg border transition-all animate-in slide-in-from-top-4 duration-300 ${status.type === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
            : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}>
            {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="font-medium text-sm">{status.message}</span>
          </div>
        )}

        {/* Login Card */}
        <div className="w-full max-w-[400px] bg-white rounded-3xl shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-100">

          {/* Decorative Header */}
          <div className="bg-emerald-600 p-8 text-center text-white">
            <div className="w-16 h-10 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Welcome Back</h2>
            <p className="text-emerald-100 text-sm mt-1">Please enter your details to sign in</p>
          </div>

          {/* Form Container */}
          <form onSubmit={handleLogin} className="p-8 space-y-5">

            {/* Username Field */}
            <div className="space-y-1.5">
              <label className="text-xs ms-2 font-bold text-slate-500 uppercase tracking-wider ml-1">
                Username
              </label>
              <div className="relative group">
                <div className="absolute left-90 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  autoComplete="off"

                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-2 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs ms-2 font-bold text-slate-500 uppercase tracking-wider ml-1">
                Password
              </label>
              <div className="relative group">
                <div className="absolute left-90 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  autoComplete="off"

                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-2 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                  required
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="group h-15 mt-2 rounded relative w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-200/50 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2 overflow-hidden"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  <span className='h-10 pt-2'>Sign In</span>
                  <ArrowRight size={16} className="absolute right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </>
              )}
            </button>

            {/* Registration Link */}
            <div className="pt-4 text-center border-t border-slate-50">
              <p className="text-slate-500 text-sm">
                New User?{' '}
                <Link
                  to="/register"
                  className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* Simple Footer */}
        <p className="mt-8 text-slate-400 text-xs tracking-wide">
          &copy; 2024 SecureAuth. All rights reserved.
        </p>
      </div>
    </>

  );
}