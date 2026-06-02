import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bell, AlertTriangle } from 'lucide-react';

const Notifications = () => {
    

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "{}"
    );

    // ================= FETCH NOTIFICATIONS =================

    useEffect(() => {

        if (!currentUser?.id) return;

        fetchNotifications();

        // MARK AS READ

        axios.put(
            `http://localhost:5000/notifications/read/${currentUser.id}`
        )
        .catch((err) => {
            console.log(err);
        });

    }, []);

    const fetchNotifications = async () => {

        try {

            const res = await axios.get(
                `http://localhost:5000/notifications/${currentUser.id}`
            );

            setNotifications(res.data);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    // ================= GUARD =================

    if (!currentUser?.id) {

        return (
            <div className="p-10">
                Please login first
            </div>
        );

    }

    // ================= LOADING =================

    if (loading) {

        return (
            <div className="flex justify-center items-center h-[70vh]">
                <div className="text-slate-500 text-lg font-semibold">
                    Loading Notifications...
                </div>
            </div>
        );

    }

    return (

        <div className="max-w-5xl mx-auto p-6">

            {/* HEADER */}

            <div className="flex items-center gap-4 mb-8">

                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                    <Bell size={28} />
                </div>

                <div>

                    <h1 className="text-3xl font-black text-slate-900">
                        Notifications
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Stock alerts and system updates
                    </p>

                </div>

            </div>

            {/* EMPTY STATE */}

            {notifications.length === 0 ? (

                <div className="bg-white rounded-3xl shadow p-16 text-center border border-slate-100">

                    <div className="w-20 h-20 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
                        <Bell size={36} className="text-slate-400" />
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800">
                        No Notifications
                    </h2>

                    <p className="text-slate-500 mt-2">
                        You're all caught up.
                    </p>

                </div>

            ) : (

                <div className="space-y-5">

                    {notifications.map((notification) => (

                        <div
                            key={notification.id}
                            className={`bg-white rounded-3xl p-6 shadow border transition-all hover:shadow-lg
                            
                            ${
                                notification.type === 'low_stock'
                                    ? 'border-red-100'
                                    : 'border-slate-100'
                            }`}
                        >

                            <div className="flex items-start gap-5">

                                {/* ICON */}

                                <div
                                    className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0
                                    
                                    ${
                                        notification.type === 'low_stock'
                                            ? 'bg-red-100 text-red-500'
                                            : 'bg-emerald-100 text-emerald-600'
                                    }`}
                                >

                                    <AlertTriangle size={26} />

                                </div>

                                {/* CONTENT */}

                                <div className="flex-1">

                                    <div className="flex items-center justify-between gap-4">

                                        <h2 className="text-lg font-black text-slate-900">
                                            Low Stock Alert
                                        </h2>

                                        {!notification.is_read && (
                                            <span className="bg-emerald-500 w-3 h-3 rounded-full"></span>
                                        )}

                                    </div>

                                    <p className="text-slate-600 mt-3 leading-relaxed whitespace-pre-line">
                                        {notification.message}
                                    </p>

                                    <p className="text-sm text-slate-400 mt-4">
                                        {new Date(
                                            notification.created_at
                                        ).toLocaleString()}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export default Notifications;