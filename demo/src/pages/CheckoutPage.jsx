import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const validCart = cart.filter(
    (item) => item.quantity > 0
  );
  const [loading, setLoading] = useState(true);

  const [coupons, setCoupons] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [sampleProducts, setSampleProducts] = useState([]);
  const [selectedSamples, setSelectedSamples] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // FETCH CART + COUPONS
  useEffect(() => {

    if (!currentUser) {
      navigate("/login");
      return;
    }

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      // USER
      const userRes = await axios.get(
        `http://localhost:5000/users/${currentUser.id}`
      );

      setCart(userRes.data.cart || []);

      // COUPONS
      const couponRes = await axios.get(
        `http://localhost:5000/my-coupons/${currentUser.id}`
      );

      const validCoupons = couponRes.data.filter(
        (coupon) =>
          !coupon.is_used &&
          coupon.status !== "Expired"
      );

      setCoupons(validCoupons);

      // SAMPLE PRODUCTS
      const sampleRes = await axios.get(
        "http://localhost:5000/sample-products"
      );

      setSampleProducts(sampleRes.data);

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  };

  // UPDATE QTY
  const updateQty = async (id, type) => {

    const updated = cart.map((item) => {

      if (String(item.id) !== String(id))
        return item;

      // STOCK LIMIT
      const currentQty =
        Number(item.quantity);

      const currentStock =
        Number(item.stocks);

      if (
        type === "increase" &&
        currentQty >= currentStock
      ) {
        return item;
      }
      return {
        ...item,
        quantity:
          type === "increase"
            ? item.quantity + 1
            : Math.max(item.quantity - 1, 0)
      };

    });

    setCart(updated);

    // UPDATE DB
    await axios.put(
      `http://localhost:5000/users/${currentUser.id}/cart`,
      {
        cart: updated
      }
    );

  };

  // REMOVE
  const removeItem = async (id) => {

    const updated = cart.filter(
      (item) =>
        String(item.id) !== String(id)
    );

    setCart(updated);

    await axios.put(
      `http://localhost:5000/users/${currentUser.id}/cart`,
      {
        cart: updated
      }
    );

  };

  const SAMPLE_TIERS = [

    {
      threshold: 3000,
      visible: 99,
      selectable: 4
    },

    {
      threshold: 2000,
      visible: 6,
      selectable: 3
    },

    {
      threshold: 1500,
      visible: 5,
      selectable: 2
    },

    {
      threshold: 1000,
      visible: 3,
      selectable: 1
    }

  ];

  // TOTAL
  const subtotal = validCart.reduce(
    (a, b) =>
      a +
      Number(b.price) *
      Number(b.quantity),
    0
  );

  const currentTier =
    SAMPLE_TIERS.find(
      tier => subtotal >= tier.threshold
    );

  const visibleSamples =
    currentTier
      ? sampleProducts.slice(
        0,
        currentTier.visible
      )
      : [];

  const handleSelectSample = (sample) => {

    const alreadySelected =
      selectedSamples.find(
        item => item.id === sample.id
      );

    if (alreadySelected) {
      return;
    }

    if (
      selectedSamples.length >=
      currentTier.selectable
    ) {
      return;
    }

    setSelectedSamples([
      ...selectedSamples,
      {
        ...sample,
        isSample: true,
        quantity: 1
      }
    ]);

  };

  useEffect(() => {

    if (!currentTier) {

      setSelectedSamples([]);
      return;

    }

    if (
      selectedSamples.length >
      currentTier.selectable
    ) {

      setSelectedSamples(
        selectedSamples.slice(
          0,
          currentTier.selectable
        )
      );

    }

  }, [subtotal]);

  let discount = 0;

  if (selectedCoupon) {

    const couponType =
      String(
        selectedCoupon.coupon_type || ""
      ).toLowerCase();

    const fixedDiscount =
      Number(
        selectedCoupon.discount_value || 0
      );

    const percentageDiscount =
      Number(
        selectedCoupon.percentage_value || 0
      );

    // FIXED COUPON
    if (
      couponType.includes("fixed")
    ) {

      discount = fixedDiscount;

    }

    // PERCENTAGE COUPON
    else if (
      couponType.includes("percent")
    ) {

      discount =
        subtotal *
        (percentageDiscount / 100);

    }

  }

  const sampleTotal =
    selectedSamples.reduce(
      (a, b) =>
        a + Number(b.sample_price),
      0
    );
  const finalTotal =
    Math.max(subtotal - discount, 0)
    + sampleTotal;

  // PLACE ORDER
  const placeOrder = async () => {

    try {

      await axios.post(
        "http://localhost:5000/checkout",
        {
          userId: currentUser.id,
          cart: validCart,
          samples: selectedSamples,
          coupon: selectedCoupon
        }
      );

      alert("Order placed successfully");

      navigate("/dashboard");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message
      );

    }

  };

  if (loading) return null;

  return (

    <div className="min-h-screen bg-gray-50 p-5">

      <h1 className="text-3xl font-bold mb-6">
        Checkout
      </h1>

      {
        cart.length === 0 ? (
          <div className="text-center mt-20">
            <h2 className="text-2xl font-bold">
              Cart Empty
            </h2>

            <button
              onClick={() =>
                navigate("/products")
              }
              className="
                mt-5
                bg-emerald-600
                text-white
                px-6 py-3
                rounded-xl
              "
            >
              Shop Now
            </button>
          </div>
        ) : (

          <div className="
            grid
            grid-cols-1 lg:grid-cols-3
            gap-6
          ">

            {/* PRODUCTS */}
            <div className="lg:col-span-2 flex flex-col gap-4">

              {
                [
                  ...selectedSamples,
                  ...cart
                ].map((item) => (

                  <div
                    key={item.id}
                    className={`rounded-2xl p-4 shadow transition-all
                     ${item.quantity < 1
                        ? "bg-gray-200 opacity-70"
                        : "bg-white"
                      }`}
                  >

                    <div className="flex gap-4">

                      <img
                        src={`http://localhost:5000/${item.images?.[0]}`}
                        className="
                          h-28
                          w-28
                          object-contain
                        "
                      />

                      <div className="flex-1">

                        <h2 className="font-bold text-lg">
                          {item.name}
                        </h2>

                        {
                          item.isSample ? (

                            <div>

                              <p className="text-pink-600 font-bold">
                                🎁 Gift Product
                              </p>

                              <p className="text-emerald-600 font-bold">
                                ${item.sample_price}
                              </p>

                            </div>

                          ) : (

                            <p className="text-emerald-600 font-bold">
                              ${item.price}
                            </p>

                          )
                        }

                        <p className="text-sm text-gray-500 mt-1">
                          Stocks: {item.stocks}
                        </p>

                        {/* OUT OF STOCK */}
                        {
                          item.stocks === 0 && (
                            <p className="text-red-500 font-semibold">
                              Out Of Stock
                            </p>
                          )
                        }

                        {/* LOW STOCK WARNING */}
                        {
                          item.stocks > 0 &&
                          item.stocks <= 5 && (
                            <p className="text-orange-500 font-semibold">
                              Only {item.stocks} left
                            </p>
                          )
                        }

                        {/* REMAINING STOCK BASED ON QTY */}
                        {
                          item.stocks > 5 &&
                          item.quantity < item.stocks && (
                            <p className="text-orange-500 text-sm font-medium">
                              {item.stocks - item.quantity} left
                            </p>
                          )
                        }

                        {/* MAX REACHED */}
                        {
                          item.quantity >= item.stocks &&
                          item.stocks > 0 && (
                            <p className="text-red-500 text-sm font-semibold">
                              Maximum stock reached
                            </p>
                          )
                        }

                        {/* QTY */}
                        {
                          item.isSample ? (

                            <div className="mt-3">

                              <button
                                onClick={() =>
                                  setSelectedSamples(
                                    selectedSamples.filter(
                                      s => s.id !== item.id
                                    )
                                  )
                                }
                                className="
          bg-red-500
          hover:bg-red-600
          text-white
          px-4
          py-2
          rounded-lg
        "
                              >
                                Remove Gift
                              </button>

                            </div>

                          ) : (

                            <div className="flex items-center gap-3 mt-3">

                              <button
                                disabled={item.quantity <= 0}
                                onClick={() =>
                                  updateQty(
                                    item.id,
                                    "decrease"
                                  )
                                }
                                className="
          border
          p-2
          rounded
          disabled:opacity-40
        "
                              >
                                <Minus size={16} />
                              </button>

                              <span>
                                {item.quantity}
                              </span>

                              <button
                                disabled={
                                  Number(item.quantity) >=
                                  Number(item.stocks)
                                }
                                onClick={() =>
                                  updateQty(
                                    item.id,
                                    "increase"
                                  )
                                }
                                className="
          border
          p-2
          rounded
          disabled:opacity-40
        "
                              >
                                <Plus size={16} />
                              </button>

                              <button
                                onClick={() =>
                                  removeItem(item.id)
                                }
                                className="text-red-500 ml-5"
                              >
                                <Trash2 size={18} />
                              </button>

                            </div>

                          )
                        }

                      </div>

                    </div>

                  </div>

                ))
              }

            </div>

            {/* SUMMARY */}
            <div className="
              bg-white
              rounded-2xl
              p-5
              shadow
              h-fit
            ">

              <h2 className="text-2xl font-bold mb-5">
                Order Summary
              </h2>

              {/* COUPONS */}
              <select
                className="
                  w-full
                  border
                  p-3
                  rounded-xl
                  mb-5
                "
                onChange={(e) => {

                  const selectedId =
                    Number(e.target.value);

                  const coupon = coupons.find(
                    (c) => c.id === selectedId
                  );

                  setSelectedCoupon(coupon);
                  console.log(coupon);

                }}
              >

                <option value="">
                  Select Coupon
                </option>

                {
                  coupons.map((coupon) => (

                    <option
                      key={coupon.id}
                      value={coupon.id}
                    >
                      {coupon.title}
                    </option>

                  ))
                }

              </select>

              <div className="space-y-3">

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    ${subtotal}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>
                    ${discount.toFixed(2)}
                  </span>
                </div>

                <div className="
                  border-t
                  pt-3
                  flex justify-between
                  font-bold text-xl
                ">


                  <span>Total</span>
                  <span>
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>

              </div>

              <button
                onClick={placeOrder}
                className="
                  mt-6
                  w-full
                  bg-emerald-600
                  hover:bg-emerald-700
                  text-white
                  py-4
                  rounded-xl
                  font-bold
                "
              >
                Place Order
              </button>

            </div>

          </div>




        )
      }

      {
        currentTier && (

          <div className="mt-6">

            <h3 className="font-bold text-lg mb-3">
              🎁 Choose
              {" "}
              {currentTier.selectable}
              {" "}
              Sample Product
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              Selected:
              {" "}
              {selectedSamples.length}
              /
              {currentTier.selectable}
            </p>

            <div className="space-y-3">

              {
                visibleSamples.map(sample => {

                  const selected =
                    selectedSamples.some(
                      s => s.id === sample.id
                    );

                  return (

                    <div
                      key={sample.id}
                      className="
                  border
                  rounded-xl
                  p-3
                  flex
                  gap-3
                  items-center
                "
                    >

                      <img
                        src={`http://localhost:5000/${sample.images?.[0]}`}
                        className="
                    h-16
                    w-16
                    object-cover
                    rounded-lg
                  "
                      />

                      <div className="flex-1">

                        <h4 className="font-semibold">
                          {sample.name}
                        </h4>

                        <p className="text-sm text-gray-500">
                          Original:
                          {" "}
                          ${sample.original_price}
                        </p>

                        <p className="text-emerald-600 font-bold">
                          Sample:
                          {" "}
                          ${sample.sample_price}
                        </p>

                      </div>
                      <button
                        onClick={() => {

                          if (selected) {

                            setSelectedSamples(
                              selectedSamples.filter(
                                s => s.id !== sample.id
                              )
                            );

                            return;
                          }

                          if (
                            selectedSamples.length >=
                            currentTier.selectable
                          ) {
                            return;
                          }

                          handleSelectSample(sample);

                        }}
                        className="bg-emerald-600 text-white px-4 py-2 rounded-lg disabled:bg-gray-300 "
                      >

                        {
                          selected
                            ? "Remove"
                            : "Choose"
                        }

                      </button>

                    </div>

                  );

                })
              }

            </div>

          </div>

        )
      }

    </div>
  );
}