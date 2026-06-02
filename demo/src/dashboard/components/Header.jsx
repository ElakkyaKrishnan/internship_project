import React, { useEffect, useState } from 'react';
import { Search, Globe, Bell, Menu } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Header = ({ setIsSidebarOpen }) => {
    const navigate = useNavigate();
    const [notificationCount, setNotificationCount] = useState(0);
     const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "{}"
    );
 useEffect(() => {

    if (!currentUser?.id) return;

    const fetchNotificationCount = () => {

        axios
            .get(
                `http://localhost:5000/notifications/unread-count/${currentUser.id}`
            )
            .then((res) => {

                setNotificationCount(res.data.count);

            })
            .catch((err) => {

                console.log(err);

            });

    };

    // INITIAL LOAD
    fetchNotificationCount();

    // AUTO REFRESH EVERY 5 SECONDS
    const interval = setInterval(() => {

        fetchNotificationCount();

    }, 5000);

    // CLEANUP
    return () => clearInterval(interval);

}, [currentUser?.id]);

   

    return (
        <header className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40 backdrop-blur-md bg-white/80">

            {/* LEFT SIDE */}
            <div className="flex items-center gap-6">

                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
                >
                    <Menu size={24} />
                </button>

                <div className="hidden md:flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl w-80 lg:w-[400px] border border-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">

                    <p>User Profiles</p>

                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4 lg:gap-8">

                <div className="hidden sm:flex gap-2">

                    <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-emerald-600 rounded-xl transition-all">
                        <Globe size={20} />
                    </button>


                    <button
                        onClick={() => navigate('/notifications')}
                        className="relative p-3 text-slate-400 hover:bg-slate-50 hover:text-emerald-600 rounded-xl transition-all"
                    >                        <Bell size={20} />
                        {notificationCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center font-bold">
                                {notificationCount}
                            </span>
                        )}                    </button>

                </div>

                <div className="flex items-center gap-4 pl-6 border-l border-slate-100">

                    <div className="hidden sm:block text-right">

                        <p className="text-sm font-black text-slate-900 leading-none">
                            {currentUser?.username || "Guest"}
                        </p>

                        <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mt-1.5">
                            {currentUser.role}
                        </p>

                    </div>

                    <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl cursor-pointer hover:bg-emerald-600 transition-colors shadow-lg shadow-slate-200">

                        {currentUser?.username?.charAt(0)?.toUpperCase()}

                    </div>

                </div>

            </div>

        </header>
    );
};

export default Header;