import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Coupons = () => {

  const [coupons, setCoupons] = useState([]);
  
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  useEffect(() => {

    fetchCoupons();

  }, []);

  const fetchCoupons = async () => {

    const res = await axios.get(
      'http://localhost:5000/coupons'
    );

    setCoupons(res.data);

  };

  const purchaseCoupon = async (couponId) => {

    const confirmBuy = window.confirm(
      "Do you want to buy this coupon?"
    );

    if (!confirmBuy) return;

    try {

      await axios.post(
        'http://localhost:5000/purchase-coupon',
        {
          user_id: currentUser.id,
          coupon_id: couponId
        }
      );

      alert("Coupon purchased successfully");

    } catch (err) {

      alert(
        err.response?.data?.message
      );

    }

  };

  return (

    <div className="p-5">

      <h1 className="text-3xl font-bold mb-5">
        Coupon Store
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {

          coupons.map(coupon => (

            <div
              key={coupon.id}
              className="border rounded-3xl p-5 shadow"
            >

              <h2 className="text-2xl font-bold">
                {coupon.title}
              </h2>

              {

                coupon.coupon_type === 'fixed'
                ? (
                  <p>
                    Buy ₹{coupon.purchase_price}
                    Get ₹{coupon.discount_value}
                  </p>
                )
                : (
                  <p>
                    {coupon.percentage_value}% OFF
                  </p>
                )

              }

              <p className="mt-2 text-sm text-gray-500">
                Expires in {coupon.expiry_minutes} mins
              </p>

              <button
                onClick={() =>
                  purchaseCoupon(coupon.id)
                }
                className="mt-4 bg-emerald-600 text-white px-5 py-2 rounded-xl"
              >
                Buy Coupon
              </button>

            </div>

          ))

        }

      </div>

    </div>

  );

};

export default Coupons;