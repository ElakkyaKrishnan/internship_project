import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

const MyCoupons = () => {

  const [coupons, setCoupons] =
    useState([]);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  useEffect(() => {

    fetchCoupons();

  }, []);

  const fetchCoupons = async () => {

    const res = await axios.get(
      `http://localhost:5000/my-coupons/${currentUser.id}`
    );

    setCoupons(res.data);

  };

  return (

    <div className="p-5">

      <h1 className="text-3xl font-bold mb-5">
        Purchased Coupons
      </h1>

      <div className="grid gap-5">

        {

          coupons.map(coupon => (

            <div
              key={coupon.id}
              className="border rounded-2xl p-5"
            >

              <h2 className="text-xl font-bold">
                {coupon.title}
              </h2>

              <p>
                Expires At:
                {
                  new Date(
                    coupon.expires_at
                  ).toLocaleString()
                }
              </p>

             <p>
  Status:
  {

    coupon.is_used
  ? 'Used'
  : coupon.status
  }
</p>

            </div>

          ))

        }

      </div>

    </div>

  );

};

export default MyCoupons;