import React from 'react';
import {
  FileText,
  Heart,
  Ship,
  TrendingUp
} from 'lucide-react';

const Overview = ({ setActiveTab, stats }) => {
  return (
    <div className="space-y-8">

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

        {[
          { label: "Active Contracts", value: "14", icon: FileText, color: "bg-emerald-50 text-emerald-600" },
          { label: "Watchlist Items", value: stats?.favCount || 0, icon: Heart, color: "bg-rose-50 text-rose-600" }, 
          { label: "Live Shipments", value: "2", icon: Ship, color: "bg-blue-50 text-blue-600" },
          { label: "Tons Exported", value: "1,240", icon: TrendingUp, color: "bg-amber-50 text-amber-600" },
        ].map((stat, i) => (
          <div
            key={i}
            onClick={() => {
              if (stat.label === "Watchlist Items") setActiveTab("favorites");
              if (stat.label === "Active Contracts") setActiveTab("cart");
              if (stat.label === "Live Shipments") setActiveTab("transport");
              if (stat.label === "Tons Exported") setActiveTab("dashboard");
            }}
            className="bg-white p-6 rounded-[2rem] border ms-2 border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >

            {/* Icon */}
            <div className={`w-12 h-12 ${stat.color} m-1 rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>

            {/* Label */}
            <p className="text-slate-500 font-semibold text-sm uppercase tracking-wider">
              {stat.label}
            </p>

            {/* Value */}
            <h3 className="text-3xl font-black mb-2 ms-2 text-slate-900 ">
              {stat.value}
            </h3>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Overview;