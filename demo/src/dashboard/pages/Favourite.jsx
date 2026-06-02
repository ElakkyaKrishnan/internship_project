import React from 'react';

const Favourite = ({ favorites }) => {

  return (

    <div className="space-y-8 ms-2">

      {/* Header */}

      <div className="flex md:flex-row md:items-end justify-between gap-4">

        <div>

          <h4 className="text-3xl font-bold text-red-300">
            Wishlist
          </h4>

          <p className="text-slate-500">
            show only stock products
          </p>

        </div>

      </div>

      {/* Grid */}

      <div className="grid inline-flex w-40 flex flex-wrap grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

        {(favorites || []).map(item => (

          <div
            key={item.id}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all group relative overflow-hidden"
          >

            {/* Image */}

            <div className="h-40 bg-slate-50 w-full rounded-3xl mb-6 overflow-hidden">

              <img
                src={`http://localhost:5000/${item.images?.[0] || 'uploads/default-product.jpg'}`}
                alt={item.name}
                className="w-full h-full object-cover"
              />

            </div>

            {/* Details */}

            <div className="flex justify-between items-start">

              <div>

                <h5 className="font-black text-slate-900 text-xl">
                  {item.name}
                </h5>

                <p className="text-emerald-600 font-black text-2xl mt-4">
                  ${item.price}
                </p>

              </div>

              <div className="bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">

                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-tighter">
                  Organic
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default Favourite;