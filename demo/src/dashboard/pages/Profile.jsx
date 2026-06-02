import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {

  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "{}"
  );

  useEffect(() => {

    if (!currentUser?.id) return;

    axios
      .get(`http://localhost:5000/profile/${currentUser.id}`)
      .then((res) => {
        setUser(res.data.user);
        setProducts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });

  }, [currentUser?.id]);

  // ================= DELETE PRODUCT =================

  const deleteProduct = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/products/${id}`
      );

      setProducts(prev =>
        prev.filter((p) => p.id !== id)
      );

      alert("Product Deleted");

    } catch (err) {
      console.log(err);
    }
  };

  // ================= GUARDS =================

  if (!currentUser?.id) {
    return <div className="p-10">Please login first</div>;
  }

  if (!user) {
    return <div className="text-center py-20">Loading Profile...</div>;
  }

  const canSeeUploadedBy =
    user.role === "admin" || user.role === "super_admin";

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* PROFILE HEADER */}
      <div className="bg-white rounded-3xl shadow-xl p-10 mb-10">

        <div className="flex justify-between items-center">

          <div>
            

            <p className="text-slate-500">
              Role: {user.role}
            </p>

            <p className="text-slate-500">
              Products: {products.length}
            </p>
          </div>

          <button
            onClick={() => navigate('/add-product')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-bold"
          >
            + Add Product
          </button>

        </div>

      </div>

      {/* PRODUCTS TABLE */}
      {products.length === 0 ? (
        <div className="bg-white p-10 rounded-3xl text-center shadow">
          No products uploaded yet.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-3xl shadow">

          <table className="w-full">

            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Price</th>
                

                {canSeeUploadedBy && (
                  <th className="p-4 text-left">Uploaded By</th>
                )}

                <th className="p-4 text-left">Image Paths</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t">

                  <td className="p-4">{product.id}</td>
                  <td className="p-4 font-semibold">{product.name}</td>
                  <td className="p-4">₹ {product.price}</td>

                  {canSeeUploadedBy && (
                    <td className="p-4 font-semibold">
                      {product.username}
                    </td>
                  )}

                  <td className="p-4">
                    <textarea
                      value={
                        product.images
                          ? product.images.join('\n')
                          : ''
                      }
                      readOnly
                      className="border rounded-lg p-2 w-72 h-24"
                    />
                  </td>

                  <td className="p-4 flex gap-3">

                    <button
                      onClick={() =>
                        navigate(`/edit-product/${product.id}`)
                      }
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default Profile;