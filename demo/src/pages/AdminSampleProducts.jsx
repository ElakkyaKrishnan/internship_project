
import React, {
  useEffect,
  useState
} from "react";
import { Navigate } from "react-router-dom";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

export default function AdminSampleProducts() {

  const navigate = useNavigate();

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/sample-products-admin"
      );

      setProducts(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  const toggleStatus = async (
    product
  ) => {

    try {

      await axios.put(
        `http://localhost:5000/sample-products/${product.id}/status`,
        {
          is_active:
            !product.is_active
        }
      );

      fetchProducts();

    } catch (err) {

      console.log(err);

    }

  };

  const deleteProduct = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete sample product?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `http://localhost:5000/sample-products/${id}`
      );

      fetchProducts();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="p-5">

      {/* HEADER */}

      <div className="
        flex
        justify-between
        items-center
        mb-6
      ">

        <h1 className="
          text-3xl
          font-bold
        ">
          Sample Products
        </h1>

        <button
          onClick={() =>
            navigate(
              "/add-sample-product"
            )
          }
          className="
            bg-emerald-600
            hover:bg-emerald-700
            text-white
            px-5
            py-3
            rounded-xl
            font-semibold
          "
        >
          Add Sample Product
        </button>

      </div>

      {/* PRODUCTS */}

      <div className="
        overflow-x-auto
        bg-white
        rounded-2xl
        shadow
      ">

        <table className="
          w-full
          text-left
        ">

          <thead className="
            bg-gray-100
          ">

            <tr>

              <th className="p-4">
                Image
              </th>

              <th className="p-4">
                Name
              </th>

              <th className="p-4">
                Original
              </th>

              <th className="p-4">
                Sample
              </th>

              <th className="p-4">
                Stocks
              </th>

              <th className="p-4">
                Status
              </th>

              <th className="p-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {
              products.map(product => (

                <tr
                  key={product.id}
                  className="
                    border-t
                  "
                >

                  <td className="p-4">

                    <img
                      src={`http://localhost:5000/${product.images?.[0]}`}
                      className="
                        h-16
                        w-16
                        object-cover
                        rounded-lg
                      "
                    />

                  </td>

                  <td className="p-4 font-semibold">
                    {product.name}
                  </td>

                  <td className="p-4">
                    ${product.original_price}
                  </td>

                  <td className="
                    p-4
                    text-emerald-600
                    font-bold
                  ">
                    ${product.sample_price}
                  </td>

                  <td className="p-4">
                    {product.stocks}
                  </td>

                  <td className="p-4">

                    {
                      product.is_active
                        ? (
                          <span className="
                            text-emerald-600
                            font-semibold
                          ">
                            Active
                          </span>
                        )
                        : (
                          <span className="
                            text-red-500
                            font-semibold
                          ">
                            Blocked
                          </span>
                        )
                    }

                  </td>

                  <td className="
                    p-4
                    flex
                    gap-2
                  ">

                    <button
                      onClick={() =>
                        navigate(
                          `/edit-sample-product/${product.id}`
                        )
                      }
                      className="
                        bg-blue-500
                        text-white
                        px-4
                        py-2
                        rounded-lg
                      "
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        toggleStatus(product)
                      }
                      className={`
                        text-white
                        px-4
                        py-2
                        rounded-lg

                        ${
                          product.is_active
                            ? "bg-red-500"
                            : "bg-emerald-600"
                        }
                      `}
                    >

                      {
                        product.is_active
                          ? "Block"
                          : "Unblock"
                      }

                    </button>

                    <button
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                      className="
                        bg-black
                        text-white
                        px-4
                        py-2
                        rounded-lg
                      "
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

    </div>

  );

}

