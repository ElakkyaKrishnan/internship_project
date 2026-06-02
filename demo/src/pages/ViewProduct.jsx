import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import axios from "axios";
import { Star } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import Navbar from '../components/Navbar';
const ViewProduct = () => {


  const navigate = useNavigate();
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [showCouponPopup, setShowCouponPopup] = useState(false);
  const { id } = useParams();
  const [showRatings, setShowRatings] = useState(false);
  const [ratingBreakdown, setRatingBreakdown] = useState({});
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [showRatingDropdown, setShowRatingDropdown] = useState(false);

  useEffect(() => {

    axios
      .get(`http://localhost:5000/products/${id}`)
      .then((res) => {

        setProduct(res.data);

        setSelectedImage(
          res.data.images?.[0]
        );
        axios
          .get(
            `http://localhost:5000/ratings/${id}`
          )
          .then((ratingRes) => {

            setAverageRating(
              ratingRes.data.averageRating
            );

            setTotalRatings(
              ratingRes.data.totalRatings
            );

            setRatingBreakdown(
              ratingRes.data.breakdown
            );

          });

      })
      .catch((err) => {
        console.log(err);
      });

  }, [id]);
const addToCart = async (product) => {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  let updatedCart = [];

  if (currentUser) {

    const res = await axios.get(
      `http://localhost:5000/users/${currentUser.id}`
    );

    updatedCart = res.data.cart || [];

  } else {
    const guestId = localStorage.getItem("guestId");
    updatedCart = JSON.parse(localStorage.getItem(`cart_${guestId}`) || "[]");
  }

  const existing = updatedCart.find(
    item => String(item.id) === String(product.id)
  );

  if (existing) {

    updatedCart = updatedCart.map(item =>
      String(item.id) === String(product.id)
        ? { ...item, quantity: (item.quantity || 1) + quantity }
        : item
    );

  } else {

    updatedCart.push({ ...product, quantity });

  }

  // SAVE
  if (currentUser) {

    await axios.put(
      `http://localhost:5000/users/${currentUser.id}/cart`,
      { cart: updatedCart }
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify({ ...currentUser, cart: updatedCart })
    );

  } else {

    const guestId = localStorage.getItem("guestId");

    localStorage.setItem(
      `cart_${guestId}`,
      JSON.stringify(updatedCart)
    );
  }

  window.dispatchEvent(new Event("storage"));

  alert("Added to cart");
};
  const addToWishlist = async () => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser) {
      alert("Please login first");
      return;
    }

    try {

      const updatedWishlist = [
        ...(currentUser.wishlist || [])
      ];

      const alreadyExists = updatedWishlist.find(
        item => item.id === product.id
      );

      if (alreadyExists) {

        alert("Already in wishlist");
        return;

      }

      updatedWishlist.push(product);

      await axios.put(
        `http://localhost:5000/users/${currentUser.id}/wishlist`,
        {
          wishlist: updatedWishlist
        }
      );

      const updatedUser = {
        ...currentUser,
        wishlist: updatedWishlist
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
      );

      alert("Added to wishlist");

    } catch (error) {

      console.log(error);

      alert("Wishlist update failed");

    }

  };

  useEffect(() => {

    if (!document.getElementById('bootstrap-cdn')) {

      const link = document.createElement('link');

      link.id = 'bootstrap-cdn';
      link.rel = 'stylesheet';

      link.href =
        'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';

      document.head.appendChild(link);

    }

  }, []);

  if (!product) {

    return (
      <div className="text-center mt-5">
        <h2>Loading product...</h2>
      </div>
    );

  }

  const totalPrice =
    (product.price * quantity).toFixed(2);

  const handleIncrement = () => {

    if (quantity >= product.stocks) {
      return;
    }

    setQuantity(prev => prev + 1);

  };

  const handleDecrement =
    () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  const submitRating = async (star) => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    try {

      await axios.post(
        'http://localhost:5000/ratings',
        {
          product_id: product.id,
          user_id: currentUser.id,
          rating: star
        }
      );

      setRating(star);

      // REFRESH AVERAGE

      const res = await axios.get(
        `http://localhost:5000/ratings/${product.id}`
      );

      setAverageRating(
        res.data.averageRating
      );

      setTotalRatings(
        res.data.totalRatings
      );

    } catch (err) {

      console.log(err);

    }

  };
  const handleBuyNow = async () => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser) {

      alert("Please login first");

      return;

    }

    try {

      const couponRes = await axios.get(
        `http://localhost:5000/active-coupons/${currentUser.id}`
      );

      setAvailableCoupons(couponRes.data);

      setShowCouponPopup(true);

    } catch (err) {

      console.log(err);

    }

  };

  const placeOrder = async () => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    let finalPrice =
      product.price * quantity;

    // APPLY COUPON

    if (selectedCoupon) {

      // FIXED COUPON

      if (
        selectedCoupon.coupon_type ===
        'fixed'
      ) {

        if (
          finalPrice <= selectedCoupon.discount_value
        ) {

          alert(
            "Coupon value exceeds product price"
          );

          return;

        }

        finalPrice =
          finalPrice - selectedCoupon.discount_value;
      }

      // PERCENTAGE COUPON

      else {

        const discount =
          (
            finalPrice *
            selectedCoupon.percentage_value
          ) / 100;

        finalPrice -= Math.min(
          discount,
          selectedCoupon.max_discount
        );

      }

    }

    try {

      await axios.post(
        'http://localhost:5000/buy-now',
        {
          product_id: product.id,

          product_name: product.name,

          buyer_id: currentUser.id,

          buyer_name: currentUser.username,

          vendor_id: product.user_id,

          quantity,

          total_price: finalPrice,

          purchased_coupon_id:
            selectedCoupon?.purchased_id
        }
      );

      alert("Order placed successfully");

      setShowCouponPopup(false);
      setSelectedCoupon(null);

    } catch (err) {

      console.log(err);

      alert("Order failed");

    }

  };
  return (
    <>
      <Navbar />

      <div className="bg-light min-vh-100 py-5">

        <div className="container">

          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">

            <div className="row g-0">

              {/* LEFT */}

              <div className="col-md-6 bg-white p-4">

                <div className="d-flex align-items-center justify-content-center">

                  <img
                    src={`http://localhost:5000/${selectedImage}`}
                    alt={product.name}
                    className="img-fluid w-3/4 max-h-60 max-w-xl rounded-3"
                    style={{
                      maxHeight: '500px',
                      objectFit: 'contain'
                    }}
                  />

                </div>

                {/* THUMBNAILS */}

                <div className="flex gap-3 mt-4 flex-wrap">

                  {

                    product.images?.map((img, index) => (

                      <img
                        key={index}
                        src={`http://localhost:5000/${img}`}
                        alt=""
                        onClick={() =>
                          setSelectedImage(img)
                        }
                        className={`
                        max-w-24 min-w-24  object-cover rounded-xl cursor-pointer border-4 transition

                        ${selectedImage === img
                            ? 'border-emerald-500'
                            : 'border-transparent'
                          }
                      `}
                      />

                    ))

                  }

                </div>

              </div>

              {/* RIGHT */}

              <div className="col-md-6 p-4 p-lg-5 bg-white border-start">
                <div className="mt-3">

                  {
                    product.stocks === 0 ? (

                      <p className="text-red-600 font-black">
                        Out Of Stock
                      </p>

                    ) : product.stocks < 5 ? (

                      <p className="text-orange-500 font-black">
                        Only {product.stocks} left
                      </p>

                    ) : null
                  }

                </div>

                <h1 className="fw-bold display-6 mb-2">
                  {product.name}
                </h1>

                <div className="relative flex items-center gap-3 mt-3">

                  {/* MAIN RATING */}
                  <div
                    onClick={() =>
                      setShowRatingDropdown(
                        !showRatingDropdown
                      )
                    }
                    className="flex items-center gap-2 cursor-pointer"
                  >

                    {/* STARS */}
                    <div className="flex items-center gap-1">

                      {[1, 2, 3, 4, 5].map((star) => (

                        <Star
                          key={star}
                          size={22}

                          onClick={(e) => {
                            e.stopPropagation();
                            submitRating(star);
                          }}

                          className={`cursor-pointer transition-all hover:scale-110

      ${star <= Math.round(averageRating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                            }
    `}
                        />

                      ))}

                    </div>

                    {/* TEXT */}
                    {
                      totalRatings > 0 ? (

                        <span className="text-sm text-slate-600 font-medium">

                          {averageRating.toFixed(1)}
                          ({totalRatings} reviews)

                        </span>

                      ) : (

                        <span className="text-sm text-slate-400">
                          No ratings yet
                        </span>

                      )
                    }

                  </div>

                  {/* DROPDOWN */}
                  {
                    showRatingDropdown && (
                      <>

                        {/* OUTSIDE OVERLAY */}
                        <div
                          onClick={() =>
                            setShowRatingDropdown(false)
                          }
                          className="fixed inset-0 z-40"
                        ></div>

                        {/* CARD */}
                        <div
                          className="
            absolute top-12 left-0 z-50
            bg-white border border-slate-200
            shadow-2xl rounded-3xl
            w-[350px] p-5
            transition-all duration-300
          "
                        >

                          {/* HEADER */}
                          <div className="flex justify-between items-start mb-4">

                            <div>

                              <div className="flex items-center gap-2">

                                <div className="flex">

                                  {[1, 2, 3, 4, 5].map((star) => (

                                    <Star
                                      key={star}
                                      size={18}
                                      className={`

                        ${star <= Math.round(averageRating)
                                          ? 'fill-yellow-400 text-yellow-400'
                                          : 'text-gray-300'
                                        }

                      `}
                                    />

                                  ))}

                                </div>

                                <span className="font-bold text-xl">

                                  {
                                    totalRatings > 0
                                      ? averageRating.toFixed(1)
                                      : '0'
                                  }

                                </span>

                              </div>

                              <p className="text-sm text-slate-500 mt-1">

                                {totalRatings} ratings

                              </p>

                            </div>

                            {/* CLOSE */}
                            <button
                              onClick={() =>
                                setShowRatingDropdown(false)
                              }
                              className="
                text-xl text-slate-400
                hover:text-black
              "
                            >
                              ×
                            </button>

                          </div>

                          {/* BREAKDOWN */}
                          <div className="space-y-3">

                            {[5, 4, 3, 2, 1].map((star) => {

                              const count =
                                ratingBreakdown?.[star] || 0;

                              const percent =
                                totalRatings > 0
                                  ? (count / totalRatings) * 100
                                  : 0;

                              return (

                                <div
                                  key={star}
                                  className="flex items-center gap-3"
                                >

                                  <span className="text-sm w-10">
                                    {star}★
                                  </span>

                                  <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">

                                    <div
                                      className="h-full bg-yellow-400 rounded-full"
                                      style={{
                                        width: `${percent}%`
                                      }}
                                    ></div>

                                  </div>

                                  <span className="text-sm text-slate-500 w-8">

                                    {count}

                                  </span>

                                </div>

                              );

                            })}

                          </div>

                          {/* FOOTER */}
                          <div className="border-t mt-3 pt-4">

                            <button
                              onClick={() =>
                                navigate(`/reviews/${product.id}`)
                              }
                              className="
                text-emerald-600
                hover:text-emerald-700
                font-semibold text-sm
              "
                            >
                              Customer Reviews →
                            </button>

                          </div>

                        </div>

                      </>
                    )
                  }

                </div>
                <div className="mb-4">

                  <h2 className="text-primary fw-bold h3">
                    ${totalPrice}
                  </h2>

                </div>

                <p className="text-secondary mb-4">
                  {product.description}
                </p>

                {/* QUANTITY */}

                <div className="row g-3 align-items-center mb-4">

                  <div className="col-auto">

                    <label className="form-label small fw-bold text-uppercase text-muted">
                      Quantity
                    </label>

                    <div
                      className="input-group"
                      style={{ width: '140px' }}
                    >

                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={handleDecrement}
                      >
                        -
                      </button>

                      <input
                        type="text"
                        className="form-control text-center fw-bold border-secondary"
                        value={quantity}
                        readOnly
                      />

                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={handleIncrement}
                      >
                        +
                      </button>

                    </div>

                  </div>

                </div>

                {/* BUTTONS */}

                <div className="d-grid gap-2 d-sm-flex">

                  <button
                    onClick={() => addToCart(product)}
                    className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold flex-grow-1"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={handleBuyNow}

                    disabled={product.stocks === 0}
                    className={`btn btn-success btn-lg px-5 py-3 rounded-pill fw-bold flex-grow-1 ${product.stocks === 0
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-emerald-600'
                      }`}
                  >
                    {product.stocks === 0
                      ? 'Out Of Stock'
                      : 'Buy Now'}
                  </button>



                  <button
                    onClick={addToWishlist}
                    className="btn btn-outline-danger btn-lg px-4 py-3 rounded-pill"
                  >
                    ❤
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>
        {
          showCouponPopup && (

            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

              <div className="bg-white p-6 rounded-3xl w-[400px]">

                <h2 className="text-2xl font-bold mb-4">
                  Available Coupons
                </h2>

                {
                  availableCoupons.length === 0 && (
                    <p className="text-gray-500 mb-3">
                      No coupons available
                    </p>
                  )
                }

                {

                  availableCoupons.map(coupon => (

                    <button
                      key={coupon.id}

                      onClick={() =>
                        setSelectedCoupon(coupon)
                      }

                      className={`
                block w-full border p-3 rounded-xl mb-3 text-left

                ${selectedCoupon?.id === coupon.id
                          ? 'border-emerald-500 bg-emerald-50'
                          : ''
                        }
              `}
                    >

                      <p className="font-bold">
                        {coupon.title}
                      </p>

                      {
                        coupon.coupon_type === 'fixed'
                          ? (
                            <p>
                              ₹{coupon.discount_value} OFF
                            </p>
                          )
                          : (
                            <p>
                              {coupon.percentage_value}% OFF
                            </p>
                          )
                      }

                    </button>

                  ))

                }

                <div className="flex gap-3 mt-4">
                  <button

                    onClick={() => {
                      setSelectedCoupon(null);
                      placeOrder();
                    }}

                    className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                  >
                    Continue Without Coupon
                  </button>

                  <button

                    onClick={placeOrder}

                    className="bg-emerald-600 text-white px-4 py-2 rounded-xl"
                  >
                    Buy Now
                  </button>

                  <button

                    onClick={() =>
                      setShowCouponPopup(false)
                    }

                    className="bg-gray-300 px-4 py-2 rounded-xl"
                  >
                    Cancel
                  </button>

                </div>

              </div>

            </div>

          )
        }

      </div>
    </>
  );

};

export default ViewProduct;