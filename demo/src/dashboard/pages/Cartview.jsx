import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Plus, Minus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Cartview = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const handleCheckout = () => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    // GUEST USER
    if (!currentUser) {
      setShowLoginPopup(true);
      return;
    }

    // LOGGED IN USER
    navigate("/checkout");
  };
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  // CLOSE HANDLER (IMPORTANT)
  const closeCart = () => {
    navigate(-1);
  };

  // FETCH CART
  useEffect(() => {
    const fetchCart = async () => {
      if (currentUser) {
        const res = await axios.get(
          `http://localhost:5000/users/${currentUser.id}`
        );
        setCart(res.data.cart || []);
      } else {
        const guestId = localStorage.getItem("guestId");
        const guestCart = JSON.parse(
          localStorage.getItem(`cart_${guestId}`) || "[]"
        );
        setCart(guestCart);
      }

      setLoading(false);
    };

    fetchCart();
  }, []);

  // LOCK BACKGROUND SCROLL
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // UPDATE
  const updateQty = async (id, type) => {
    const updated = cart.map((item) => {
      const itemId = item.id ?? item.product_id ?? item._id;

      if (String(itemId) === String(id)) {
        return {
          ...item,
          quantity:
            type === "increase"
              ? item.quantity + 1
              : Math.max(item.quantity - 1, 1),
        };
      }
      return item;
    });

    setCart(updated);

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser) {
      const guestId = localStorage.getItem("guestId");
      localStorage.setItem(`cart_${guestId}`, JSON.stringify(updated));
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/users/${currentUser.id}/cart`,
        { cart: updated }
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          ...currentUser,
          cart: updated
        })
      );
    } catch (err) {
      console.log("Qty update failed:", err);
    }
  };

  // REMOVE
  const removeItem = async (id) => {
    const updated = cart.filter(
      (i) => String(i.id ?? i._id) !== String(id)
    );

    setCart(updated);

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    // GUEST USER
    if (!currentUser) {
      const guestId = localStorage.getItem("guestId");

      localStorage.setItem(
        `cart_${guestId}`,
        JSON.stringify(updated)
      );

      return;
    }

    // LOGGED IN USER → UPDATE DB
    try {
      await axios.put(
        `http://localhost:5000/users/${currentUser.id}/cart`,
        { cart: updated }
      );

      // also sync localStorage
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          ...currentUser,
          cart: updated
        })
      );

    } catch (err) {
      console.log("Cart update failed:", err);
    }
  };

  const total = cart.reduce(
    (a, b) => a + b.price * b.quantity,
    0
  );

  if (loading) return null;

  return (
    <div className="fixed inset-0 z-[9999]">

      {/* BACKDROP (NO BLUR, NO WHITE) */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-transparent"
      />

      {/* DRAWER */}
      <div
        className={`
          absolute top-0 right-0 h-full
          w-full sm:w-[420px]

          bg-white shadow-2xl
          flex flex-col
          transition-transform duration-500
        `}
      >

        {/* HEADER */}
        <div className="border-b p-4 flex flex-col gap-2">

          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">My Cart</h1>

            <button
              onClick={closeCart}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X />
            </button>
          </div>

          <p className="text-sm text-gray-500">
            {cart.length} items
          </p>

          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm bg-gray-100 px-3 py-1 rounded w-fit"
          >
            {expanded ? "Collapse" : "Expand"}
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-4 overflow-y-auto flex-1">

          {cart.length === 0 ? (
            <p className="text-center mt-10">
              Cart is empty
            </p>
          ) : (
            <div className="flex flex-col gap-4">

              {cart.map((item) => {
                const id = item.id ?? item._id;

                return (
                  <div
                    key={id}
                    className="border rounded-xl p-3"
                  >
                    <img
                      src={`http://localhost:5000/${item.images?.[0]}`}
                      className="h-32 w-full object-contain"
                    />

                    <h2 className="font-semibold mt-2">
                      {item.name}
                    </h2>

                    <p className="text-emerald-600 font-bold">
                      ${item.price}
                    </p>

                    <div className="flex justify-between items-center mt-2">

                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQty(id, "decrease")}>
                          <Minus size={16} />
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => updateQty(id, "increase")}>
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(id)}
                        className="text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </div>
                );
              })}

            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t p-4 font-bold">
          Total: ${total}
        </div>
        <div className="border-t p-4">

          <div className="font-bold mb-4">
            Total: ${total}
          </div>
          {/* checkout */}
          <button
            onClick={handleCheckout}
            className="
      w-full
      bg-emerald-600
      hover:bg-emerald-700
      text-white
      py-3
      rounded-xl
      font-semibold
    "
          >
            Checkout
          </button>

        </div>

      </div>
      {/* login popup */}
      {
        showLoginPopup && (
          <div className="
      fixed inset-0
      bg-black/40
      flex items-center justify-center
      z-[10000]
    ">

            <div className="
        bg-white
        p-6
        rounded-2xl
        w-[90%]
        max-w-md
      ">

              <h2 className="text-2xl font-bold mb-3">
                Login Required
              </h2>

              <p className="text-gray-600 mb-6">
                Please login or register to continue checkout.
              </p>

              <div className="flex gap-3">

                <button
                  onClick={() =>
                    navigate("/login", {
                      state: { fromCheckout: true }
                    })
                  }
                  className="
              flex-1
              bg-emerald-600
              text-white
              py-3
              rounded-xl
            "
                >
                  Login
                </button>

                <button
                  onClick={() =>
                    navigate("/register", {
                      state: { fromCheckout: true }
                    })
                  }
                  className="
              flex-1
              border
              py-3
              rounded-xl
            "
                >
                  Register
                </button>

              </div>

            </div>

          </div>
        )
      }
    </div>
  );
};

export default Cartview;