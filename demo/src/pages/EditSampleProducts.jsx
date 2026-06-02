import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  useNavigate,
  useParams
} from "react-router-dom";

export default function EditSampleProduct() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [loading, setLoading] =
    useState(true);

  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [originalPrice, setOriginalPrice] =
    useState("");

  const [samplePrice, setSamplePrice] =
    useState("");

  const [stocks, setStocks] =
    useState("");

  const [images, setImages] =
    useState([]);

  const [previewImages, setPreviewImages] =
    useState([]);

  // FETCH SAMPLE PRODUCT
  useEffect(() => {

    fetchSampleProduct();

  }, []);

  const fetchSampleProduct = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/sample-products"
      );

      const product =
        res.data.find(
          item =>
            String(item.id) === String(id)
        );

      if (!product) {

        alert("Sample product not found");

        navigate("/dashboard");

        return;

      }

      setName(product.name || "");

      setDescription(
        product.description || ""
      );

      setOriginalPrice(
        product.original_price || ""
      );

      setSamplePrice(
        product.sample_price || ""
      );

      setStocks(
        product.stocks || ""
      );

      setPreviewImages(
        product.images || []
      );

    } catch (err) {

      console.log(err);

      alert("Failed to fetch product");

    }

    setLoading(false);

  };

  // HANDLE IMAGE CHANGE
  const handleImageChange = (e) => {

    const files =
      Array.from(e.target.files);

    setImages(files);

  };

  // UPDATE SAMPLE PRODUCT
  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      const formData =
        new FormData();

      formData.append(
        "name",
        name
      );

      formData.append(
        "description",
        description
      );

      formData.append(
        "original_price",
        originalPrice
      );

      formData.append(
        "sample_price",
        samplePrice
      );

      formData.append(
        "stocks",
        stocks
      );

      images.forEach((img) => {

        formData.append(
          "images",
          img
        );

      });

      await axios.put(
        `http://localhost:5000/sample-products/${id}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      alert(
        "Sample product updated successfully"
      );

      navigate(
        "/dashboard"
      );

    } catch (err) {

      console.log(err);

      alert("Update failed");

    }

  };

  if (loading) return null;

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="
        max-w-3xl
        mx-auto
        bg-white
        rounded-2xl
        shadow
        p-6
      ">

        <h1 className="
          text-3xl
          font-bold
          mb-6
        ">
          Edit Sample Product
        </h1>

        <form
          onSubmit={handleUpdate}
          className="space-y-5"
        >

          {/* NAME */}
          <div>

            <label className="
              font-semibold
              block
              mb-2
            ">
              Product Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
              className="
                w-full
                border
                rounded-xl
                p-3
                outline-none
                focus:ring-2
                focus:ring-emerald-500
              "
            />

          </div>

          {/* DESCRIPTION */}
          <div>

            <label className="
              font-semibold
              block
              mb-2
            ">
              Description
            </label>

            <textarea
              rows="4"
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              required
              className="
                w-full
                border
                rounded-xl
                p-3
                outline-none
                focus:ring-2
                focus:ring-emerald-500
              "
            />

          </div>

          {/* ORIGINAL PRICE */}
          <div>

            <label className="
              font-semibold
              block
              mb-2
            ">
              Original Price
            </label>

            <input
              type="number"
              value={originalPrice}
              onChange={(e) =>
                setOriginalPrice(
                  e.target.value
                )
              }
              required
              className="
                w-full
                border
                rounded-xl
                p-3
                outline-none
                focus:ring-2
                focus:ring-emerald-500
              "
            />

          </div>

          {/* SAMPLE PRICE */}
          <div>

            <label className="
              font-semibold
              block
              mb-2
            ">
              Sample Price
            </label>

            <input
              type="number"
              value={samplePrice}
              onChange={(e) =>
                setSamplePrice(
                  e.target.value
                )
              }
              required
              className="
                w-full
                border
                rounded-xl
                p-3
                outline-none
                focus:ring-2
                focus:ring-emerald-500
              "
            />

          </div>

          {/* STOCKS */}
          <div>

            <label className="
              font-semibold
              block
              mb-2
            ">
              Stocks
            </label>

            <input
              type="number"
              value={stocks}
              onChange={(e) =>
                setStocks(
                  e.target.value
                )
              }
              required
              className="
                w-full
                border
                rounded-xl
                p-3
                outline-none
                focus:ring-2
                focus:ring-emerald-500
              "
            />

          </div>

          {/* EXISTING IMAGES */}
          <div>

            <label className="
              font-semibold
              block
              mb-3
            ">
              Existing Images
            </label>

            <div className="
              flex
              gap-4
              flex-wrap
            ">

              {
                previewImages.map(
                  (img, index) => (

                    <img
                      key={index}
                      src={`http://localhost:5000/${img}`}
                      className="
                        w-24
                        h-24
                        object-cover
                        rounded-xl
                        border
                      "
                    />

                  )
                )
              }

            </div>

          </div>

          {/* NEW IMAGES */}
          <div>

            <label className="
              font-semibold
              block
              mb-2
            ">
              Upload New Images
            </label>

            <input
              type="file"
              multiple
              onChange={handleImageChange}
              className="
                w-full
                border
                rounded-xl
                p-3
              "
            />

          </div>

          {/* BUTTONS */}
          <div className="
            flex
            gap-4
            pt-4
          ">

            <button
              type="submit"
              className="
                bg-emerald-600
                hover:bg-emerald-700
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              Update Product
            </button>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/dashboard"
                )
              }
              className="
                bg-gray-300
                hover:bg-gray-400
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}