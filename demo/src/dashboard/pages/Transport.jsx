import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

import {
  Ship,
  MapPin,
  Globe,
  PackageCheck,
  XCircle,
  Truck,
  CheckCircle2,
  Clock3,
  User,
  Package
} from 'lucide-react';

const Transport = () => {

  const [transportDetails, setTransportDetails] =
    useState([]);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // ================= FETCH SHIPMENTS =================

  useEffect(() => {

    if (!currentUser) return;

    let endpoint = '';

    // USER

    if (currentUser.role === 'user') {

      endpoint =
        `http://localhost:5000/shipments/user/${currentUser.id}`;

    }

    // VENDOR / ADMIN / SUPER ADMIN

    else {

      endpoint =
        `http://localhost:5000/shipments/vendor/${currentUser.id}?role=${currentUser.role}`;

    }

    axios
      .get(endpoint)
      .then((res) => {

        const formatted = res.data.map(
          (shipment) => ({

            ...shipment,

            progress:
              shipment.status === 'Pending'
                ? 25
                : shipment.status === 'Accepted'
                ? 70
                : shipment.status === 'Delivered'
                ? 100
                : 10,

            origin: 'Skyline Warehouse',

            destination:
              shipment.buyer_name,

            eta: '2 - 3 Working Days',

            carrier: 'Skyline Express'

          })
        );

        setTransportDetails(formatted);

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);

  // ================= UPDATE STATUS =================

  const updateShipment = async (
    id,
    status
  ) => {

    try {

      await axios.put(
        `http://localhost:5000/shipments/${id}`,
        { status }
      );

      setTransportDetails((prev) =>

        prev.map((item) =>

          item.id === id
            ? {
                ...item,
                status,

                progress:
                  status === 'Accepted'
                    ? 70
                    : status === 'Delivered'
                    ? 100
                    : status === 'Rejected'
                    ? 10
                    : 25
              }
            : item

        )

      );

    } catch (err) {

      console.log(err);

    }

  };

  // ================= STATUS STYLE =================

  const getStatusStyle = (status) => {

    switch (status) {

      case 'Accepted':

        return {
          bg: 'bg-emerald-100',
          text: 'text-emerald-700',
          border: 'border-emerald-200',
          icon: <CheckCircle2 size={16} />
        };

      case 'Rejected':

        return {
          bg: 'bg-red-100',
          text: 'text-red-700',
          border: 'border-red-200',
          icon: <XCircle size={16} />
        };

      case 'Delivered':

        return {
          bg: 'bg-blue-100',
          text: 'text-blue-700',
          border: 'border-blue-200',
          icon: <Truck size={16} />
        };

      default:

        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-700',
          border: 'border-yellow-200',
          icon: <Clock3 size={16} />
        };

    }

  };

  return (

    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* HEADER */}

      <div className="mb-10">

        <h3
          className="
            text-4xl md:text-5xl
            font-black text-slate-900
            tracking-tight
          "
        >
          Shipment Dashboard
        </h3>

        <p className="text-slate-500 mt-3 text-lg">
          Manage and track all shipment activities
        </p>

      </div>

      {/* EMPTY */}

      {
        transportDetails.length === 0 && (

          <div
            className="
              bg-white border border-slate-200
              rounded-[2rem]
              p-16 text-center shadow-sm
            "
          >

            <div
              className="
                w-24 h-24 mx-auto mb-6
                bg-slate-100 rounded-full
                flex items-center justify-center
              "
            >

              <Ship
                size={42}
                className="text-slate-400"
              />

            </div>

            <h4
              className="
                text-3xl font-black
                text-slate-800 mb-3
              "
            >
              No Shipments Found
            </h4>

            <p className="text-slate-500">
              Orders and transport details will appear here.
            </p>

          </div>

        )
      }

      {/* SHIPMENTS GRID */}

      <div
        className="
          grid grid-cols-1
          xl:grid-cols-2
          gap-8 items-start
        "
      >

        {
          transportDetails.map((track) => {

            const style =
              getStatusStyle(track.status);

            const isCompleted =
              track.status === 'Accepted' ||
              track.status === 'Rejected' ||
              track.status === 'Delivered';

            return (

              isCompleted ? (

                // SMALL HISTORY CARD

                <div
                  key={track.id}
                  className="
                    bg-white border border-slate-200
                    rounded-3xl p-5 shadow-sm
                    hover:shadow-md transition-all
                  "
                >

                  <div className="flex items-center justify-between">

                    {/* LEFT */}

                    <div className="flex items-center gap-4">

                      <div
                        className={`
                          w-14 h-14 rounded-2xl
                          flex items-center justify-center

                          ${style.bg}
                          ${style.text}
                        `}
                      >

                        {style.icon}

                      </div>

                      <div>

                        <h4 className="font-black text-slate-900 text-lg">
                          {track.product_name}
                        </h4>

                        <p className="text-slate-500 text-sm">
                          Ordered by {track.buyer_name}
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          Quantity: {track.quantity}
                        </p>

                      </div>

                    </div>

                    {/* RIGHT */}

                    <div className="text-right">

                      <div
                        className={`
                          px-4 py-2 rounded-2xl
                          text-sm font-black border
                          inline-flex items-center gap-2

                          ${style.bg}
                          ${style.text}
                          ${style.border}
                        `}
                      >

                        {style.icon}

                        {track.status}

                      </div>

                      <p className="text-xs text-slate-400 mt-2">
                        Shipment #{track.id}
                      </p>

                    </div>

                  </div>

                </div>

              ) : (

                // BIG ACTIVE CARD

                <div
                  key={track.id}
                  className="
                    bg-white rounded-[2rem]
                    border border-slate-200
                    shadow-sm overflow-hidden
                    hover:shadow-xl
                    transition-all duration-300
                  "
                >

                  {/* TOP BAR */}

                  <div
                    className="
                      p-6 border-b border-slate-100
                      flex items-center justify-between
                      gap-4
                    "
                  >

                    <div className="flex items-center gap-4">

                      <div
                        className="
                          w-16 h-16
                          rounded-2xl
                          bg-emerald-50
                          text-emerald-600 mb-2
                          flex items-center justify-center
                        "
                      >

                        <Ship size={20} />

                      </div>

                      <div>

                        <p
                          className="
                            text-xs uppercase
                            tracking-[0.25em]
                            text-slate-400
                            font-black mb-1
                          "
                        >
                          Shipment ID
                        </p>

                        <h5
                          className="
                            text-2xl font-black
                            text-slate-900
                          "
                        >
                          #{track.id}
                        </h5>

                      </div>

                    </div>

                    {/* STATUS */}

                    <div
                      className={`
                        flex items-center gap-2
                        px-4 py-2 rounded-2xl
                        border font-black text-sm

                        ${style.bg}
                        ${style.text}
                        ${style.border}
                      `}
                    >

                      {style.icon}

                      {track.status}

                    </div>

                  </div>

                  {/* BODY */}

                  <div className="p-6">

                    {/* PRODUCT */}

                    <div
                      className="
                        flex items-start justify-between
                        gap-4 mb-6
                      "
                    >

                      <div>

                        <p
                          className="
                            text-xs mx-2 uppercase
                            tracking-[0.25em]
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          Product
                        </p>

                        <h5
                          className="
                            text-2xl font-black mx-2
                            text-slate-900 leading-tight
                          "
                        >
                          {track.product_name}
                        </h5>

                      </div>

                      <div
                        className="
                          w-14 h-14 rounded-2xl
                          bg-slate-100
                          flex items-center justify-center
                          text-slate-600
                        "
                      >

                        <Package size={24} />

                      </div>

                    </div>

                    {/* INFO CARDS */}

                    <div
                      className="
                        grid grid-cols-2
                        gap-4 mb-8
                      "
                    >

                      <div
                        className="
                          bg-slate-50 rounded-2xl
                          p-4 border border-slate-100
                        "
                      >

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          Quantity
                        </p>

                        <h5
                          className="
                            text-2xl font-black
                            text-slate-900
                          "
                        >
                          {track.quantity}
                        </h5>

                      </div>

                      <div
                        className="
                          bg-slate-50 rounded-2xl
                          p-4 border border-slate-100
                        "
                      >

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          Total Price
                        </p>

                        <h5
                          className="
                            text-2xl font-black
                            text-emerald-600
                          "
                        >
                          ${track.total_price}
                        </h5>

                      </div>

                    </div>

                    {/* CUSTOMER */}

                    <div
                      className="
                        flex items-center gap-4
                        bg-slate-50
                        border border-slate-100
                        rounded-2xl p-5 mb-8
                      "
                    >

                      <div
                        className="
                          w-12 h-12 rounded-xl
                          bg-white
                          flex items-center justify-center
                          border border-slate-200
                        "
                      >

                        <User size={20} />

                      </div>

                      <div>

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-1
                          "
                        >
                          Customer
                        </p>

                        <h6
                          className="
                            text-lg font-black
                            text-slate-900
                          "
                        >
                          {track.buyer_name}
                        </h6>

                      </div>

                    </div>

                    {/* PROGRESS */}

                    <div className="mb-8">

                      <div
                        className="
                          flex justify-between
                          items-center mb-3
                        "
                      >

                        <span
                          className="
                            text-sm font-black
                            text-slate-700
                          "
                        >
                          Delivery Progress
                        </span>

                        <span
                          className="
                            text-sm font-black
                            text-emerald-600
                          "
                        >
                          {track.progress}%
                        </span>

                      </div>

                      <div
                        className="
                          h-4 rounded-full
                          bg-slate-100 overflow-hidden
                        "
                      >

                        <div
                          className="
                            h-full bg-emerald-600
                            rounded-full
                            transition-all duration-1000
                          "
                          style={{
                            width: `${track.progress}%`
                          }}
                        ></div>

                      </div>

                    </div>

                    {/* ROUTE */}

                    <div
                      className="
                        grid grid-cols-2 gap-4
                        mb-8
                      "
                    >

                      <div
                        className="
                          p-4 rounded-2xl
                          border border-slate-100
                          bg-slate-50
                        "
                      >

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          Origin
                        </p>

                        <div
                          className="
                            flex items-center gap-2
                            font-black text-slate-800
                          "
                        >

                          <MapPin size={16} />

                          {track.origin}

                        </div>

                      </div>

                      <div
                        className="
                          p-4 rounded-2xl
                          border border-slate-100
                          bg-slate-50
                        "
                      >

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          Destination
                        </p>

                        <div
                          className="
                            flex items-center gap-2
                            font-black text-emerald-600
                          "
                        >

                          <Globe size={15} />

                          {track.destination}

                        </div>

                      </div>

                    </div>

                    {/* EXTRA DETAILS */}

                    <div
                      className="
                        grid grid-cols-2
                        gap-4 mb-8
                      "
                    >

                      <div
                        className="
                          p-4 rounded-2xl
                          border border-slate-100
                        "
                      >

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          Carrier
                        </p>

                        <h5 className="font-black text-slate-800">
                          {track.carrier}
                        </h5>

                      </div>

                      <div
                        className="
                          p-4 rounded-2xl
                          border border-slate-100
                        "
                      >

                        <p
                          className="
                            text-xs uppercase
                            tracking-widest
                            text-slate-400
                            font-black mb-2
                          "
                        >
                          ETA
                        </p>

                        <h5 className="font-black text-slate-800">
                          {track.eta}
                        </h5>

                      </div>

                    </div>

                    {/* ACTIONS */}

                    {
                      track.status === 'Pending' &&
                      ['vendor', 'admin', 'super_admin']
                        .includes(currentUser.role) && (

                        <div className="flex gap-4">

                          <button
                            onClick={() =>
                              updateShipment(
                                track.id,
                                'Accepted'
                              )
                            }
                            className="
                              flex-1 py-4 rounded-2xl
                              bg-emerald-600
                              text-white font-black
                              hover:scale-[1.02]
                              transition-all
                              flex items-center
                              justify-center gap-2
                            "
                          >

                            <PackageCheck size={20} />

                            Accept

                          </button>

                          <button
                            onClick={() =>
                              updateShipment(
                                track.id,
                                'Rejected'
                              )
                            }
                            className="
                              flex-1 py-4 rounded-2xl
                              bg-red-500
                              text-white font-black
                              hover:scale-[1.02]
                              transition-all
                              flex items-center
                              justify-center gap-2
                            "
                          >

                            <XCircle size={20} />

                            Reject

                          </button>

                        </div>

                    )}

                  </div>

                </div>

              )

            );

          })
        }

      </div>

    </div>

  );

};

export default Transport;