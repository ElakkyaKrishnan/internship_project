import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {

    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        specs: '',
        stocks: '',
    });

    const [images, setImages] = useState([]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const productData = new FormData();

            productData.append(
                'name',
                formData.name
            );

            productData.append(
                'description',
                formData.description
            );

            productData.append(
                'price',
                formData.price
            );

            productData.append(
                'specs',
                formData.specs
            );

            productData.append(
                'user_id',
                currentUser.id
            );
            productData.append(
                'role',
                currentUser.role

            );
             productData.append(
                'stocks',
                formData.stocks

            )

            // MULTIPLE IMAGE UPLOAD
            for (let i = 0; i < images.length; i++) {

                productData.append(
                    'images',
                    images[i]
                );

            }

            await axios.post(
                'http://localhost:5000/products',
                productData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            alert('Product Added Successfully');

            navigate('/products');

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                'Failed to add product'
            );

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-10">

                <h1 className="text-3xl font-black mb-8 text-slate-800">
                    Add Product
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {/* PRODUCT NAME */}

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border"
                        required
                    />

                    {/* DESCRIPTION */}

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border h-32"
                        required
                    />

                    {/* MULTIPLE IMAGE INPUT */}

                    <div>

                        <label className="block mb-2 font-semibold text-slate-700">
                            Upload Product Images
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {

                                const files = Array.from(e.target.files);

                                setImages(files);

                            }}
                            className="w-full p-4 rounded-xl border"
                        />
                        <div className="flex flex-wrap gap-2 mt-3">

                            {images.map((img, index) => (

                                <div
                                    key={index}
                                    className="bg-slate-200 px-3 py-1 rounded-lg text-sm"
                                >
                                    {img.name}
                                </div>

                            ))}

                        </div>

                    </div>

                    {/* PRICE */}

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border"
                        required
                    />

                    {/* SPECS */}

                    <textarea
                    
                        name="specs"
                        placeholder="Specs separated by commas"
                        value={formData.specs}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border h-28"
                        required
                    />

                    {/* stocks */}

                    <textarea 
                    type='number'
                    name='stocks'
                    placeholder='Enter product stocks'
                    value={formData.stocks}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border h-28"
                    />


                    {/* SUBMIT */}

                    <button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 transition text-white py-4 rounded-xl font-bold"
                    >
                        Add Product
                    </button>

                    



                </form>

            </div>

        </div>

    );
};

export default AddProduct;