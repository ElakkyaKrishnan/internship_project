import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Users from './pages/Users';
import Overview from './pages/Overview';
import CartView from './pages/Cartview';
import Favourite from './pages/Favourite';
import Transport from './pages/Transport';
import Profile from './pages/Profile';
import Roles from './pages/Roles';
import MyCoupons from '../pages/MyCoupons';
import Coupons from '../pages/Coupons';
import AdminSampleProducts from '../pages/AdminSampleProducts';

import { TRANSPORT_DETAILS } from './data/dashboardData';

export default function DashboardPage() {

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  const [cart, setCart] = useState(currentUser?.cart || []);
  const [favorites, setFavorites] = useState(currentUser?.wishlist || []);
  const [transportDetails] = useState(TRANSPORT_DETAILS);

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // ✅ FIXED SYNC EFFECT
  useEffect(() => {
    const syncUserData = () => {
      const updatedUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

      setCart(updatedUser?.cart || []);
      setFavorites(updatedUser?.wishlist || []);
    };

    syncUserData();

    window.addEventListener("storage", syncUserData);

    return () => {
      window.removeEventListener("storage", syncUserData);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {

      case 'dashboard':
        return (
          <Overview
            setActiveTab={setActiveTab}
            stats={{
              cartCount: cart.length,
              favCount: favorites.length
            }}
          />
        );

      case 'cart':
        return (
          <CartView
            cart={cart}
            updateQty={updateQty}
            removeItem={removeItem}
          />
        );

      case 'favorites':
        return <Favourite favorites={favorites} />;

      case 'transport':
        return <Transport transportDetails={transportDetails} />;

      case 'products':
        return <Profile />;

      case 'users':
        return <Users />;

      case 'coupons':
        return <Coupons />;
      case 'mycoupons':
        return <MyCoupons />;
      case 'sampleProducts':
        return <AdminSampleProducts />;

      case 'roles':
        return currentUser?.role === 'super_admin'
          ? <Roles />
          : <div className="p-10">Access Denied</div>;

      default:
        return <Overview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col">

        <Header setIsSidebarOpen={setIsSidebarOpen} />

        <main className="p-6 lg:p-10">
          {renderContent()}
        </main>

      </div>
    </div>
  );
}