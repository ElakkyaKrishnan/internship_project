
import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

export default function AddSampleProducts() {

  const [products, setProducts] =
    useState([]);

  const [formData, setFormData] =
    useState({

      name: "",
      description: "",
      original_price: "",
      sample_price: "",
      stocks: ""

    });

  const [images, setImages] =
    useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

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

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append(
        "name",
        formData.name
      );

      data.append(
        "description",
        formData.description
      );

      data.append(
        "original_price",
        formData.original_price
      );

      data.append(
        "sample_price",
        formData.sample_price
      );

      data.append(
        "stocks",
        formData.stocks
      );

      data.append(
        "role",
        currentUser.role
      );

      for (
        let i = 0;
        i < images.length;
        i++
      ) {

        data.append(
          "images",
          images[i]
        );

      }

      if (editingId) {

        await axios.put(
          `http://localhost:5000/sample-products/${editingId}`,
          data
        );

      } else {

        await axios.post(
          "http://localhost:5000/sample-products",
          data
        );

      }

      setFormData({

        name: "",
        description: "",
        original_price: "",
        sample_price: "",
        stocks: ""

      });

      setImages([]);

      setEditingId(null);

      fetchProducts();

    } catch (err) {

      console.log(err);

    }

  };

  const handleEdit = (product) => {

    setEditingId(product.id);

    setFormData({

      name: product.name,
      description:
        product.description,

      original_price:
        product.original_price,

      sample_price:
        product.sample_price,

      stocks: product.stocks

    });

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

  return (

    <div className="p-5">

      <h1 className="
        text-3xl
        font-bold
        mb-6
      ">
       Add Sample Products
      </h1>

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          p-5
          rounded-2xl
          shadow
          mb-8
          grid
          grid-cols-1
          md:grid-cols-2
          gap-4
        "
      >

        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value
            })
          }
          className="
            border
            p-3
            rounded-xl
          "
          required
        />

        <input
          type="number"
          placeholder="Original Price"
          value={
            formData.original_price
          }
          onChange={(e) =>
            setFormData({
              ...formData,
              original_price:
                e.target.value
            })
          }
          className="
            border
            p-3
            rounded-xl
          "
          required
        />

        <input
          type="number"
          placeholder="Sample Price"
          value={
            formData.sample_price
          }
          onChange={(e) =>
            setFormData({
              ...formData,
              sample_price:
                e.target.value
            })
          }
          className="
            border
            p-3
            rounded-xl
          "
          required
        />

        <input
          type="number"
          placeholder="Stocks"
          value={formData.stocks}
          onChange={(e) =>
            setFormData({
              ...formData,
              stocks: e.target.value
            })
          }
          className="
            border
            p-3
            rounded-xl
          "
          required
        />

        <textarea
          placeholder="Description"
          value={
            formData.description
          }
          onChange={(e) =>
            setFormData({
              ...formData,
              description:
                e.target.value
            })
          }
          className="
            border
            p-3
            rounded-xl
            md:col-span-2
          "
          rows="4"
          required
        />

        <input
          type="file"
          multiple
          onChange={(e) =>
            setImages(e.target.files)
          }
          className="
            md:col-span-2
          "
        />

        <button
          type="submit"
          className="
            bg-emerald-600
            hover:bg-emerald-700
            text-white
            py-3
            rounded-xl
            md:col-span-2
          "
        >

          {
            editingId
              ? "Update Sample"
              : "Add Sample"
          }

        </button>

      </form>

      {/* PRODUCTS */}



    </div>

  );

}

