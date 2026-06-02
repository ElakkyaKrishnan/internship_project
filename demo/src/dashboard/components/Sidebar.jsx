import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  ShoppingCart,
  Heart,
  User,
  Users,
  Ship,
  Shield,
  X,
  Gift,
  LogOut
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "{}"
  );
  const role = currentUser?.role || 'user';
  const navigate = useNavigate();

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'favorites', label: 'Wishlist', icon: Heart },
    { id: 'transport', label: 'Shipment Tracking', icon: Ship },
    { id: 'coupons', label: 'Purchase Coupons', icon: ShoppingCart},
    { id: 'mycoupons', label: 'My Coupons', icon: ShoppingCart },
    {id: 'sampleProducts', label:'sample Products', icon: Gift},
    ...(currentUser.role !== 'user'
      ? [{
          id: 'products',
          label: 'Products',
          icon: ShoppingCart
        }]
      : []),
    ...(role === 'admin' || role === 'super_admin'
      ? [
          {
            id: 'users',
            label: 'Users',
            icon: Users
          }
        ]
      : []),
    ...(role === 'super_admin'
      ? [
          {
            id: 'roles',
            label: 'Roles',
            icon: Shield
          }
        ]
      : [])
  ];

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div
      className={`
        fixed inset-y-0 left-0 z-50
        h-screen w-64 bg-[#181818] text-white
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:sticky lg:top-0
        border-r border-[#222222] flex flex-col shrink-0
      `}
    >
      {/* Hidden scrollbar styling */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* 1. Header Section */}
      <div className="flex items-start justify-between px-5 pt-6 pb-4 shrink-0">
        <div className="leading-tight">
          <h1 className="text-2xl text-white font-bold tracking-wide">
            SKYLINE
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] bg-gradient-to-r from-[#e2e8f0] to-[#94a3b8] bg-clip-text text-transparent mt-0.5">
            Enterprises
          </p>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-zinc-500 hover:text-white transition-colors pt-1"
        >
          <X size={20} />
        </button>
      </div>

      {/* 2. Scrollable Navigation Area */}
      <nav className="flex-1 overflow-y-auto px-5 py-4 space-y-2 no-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === "home") {
                navigate("/");
              } else {
                setActiveTab(item.id);
              }
              if (window.innerWidth < 1024) {
                setIsOpen(false);
              }
            }}
            className={`
              flex items-center gap-3
              px-4 py-3 rounded-xl
              text-sm font-medium
              transition-all duration-200
              w-full shrink-0
              ${activeTab === item.id
                ? 'bg-gradient-to-r from-[#223326] to-[#455b3b] text-white shadow-md'
                : 'text-zinc-400 hover:bg-[#252525] hover:text-zinc-200'
              }
            `}
          >
            <item.icon
              size={19}
              strokeWidth={activeTab === item.id ? 2.5 : 2}
            />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* 3. Footer Section / Logout */}
      <div className="px-5 py-4 border-t border-[#222222] bg-[#181818] shrink-0">
        <button 
          onClick={handleLogout}
          className="
            flex items-center gap-3
            px-4 py-3
            rounded-xl
            text-zinc-400
            hover:bg-red-500/5
            hover:text-red-400
            transition-all duration-200
            w-full
          "
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">
            Logout
          </span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;