import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditProduct = () => {

    const { id } = useParams();
    console.log(id);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        specs: '',
        stocks:'',
    });

    const [images, setImages] = useState([]);

    const [existingImages, setExistingImages] = useState([]);

    useEffect(() => {

        axios
            .get(`http://localhost:5000/products/${id}`)
            .then((res) => {

                setFormData({
                    name: res.data.name || '',
                    description: res.data.description || '',
                    price: res.data.price || '',
                    specs: res.data.specs || '',
                    stocks:res.data.stocks || '',
                });

                setExistingImages(
                    res.data.images || []
                );

            })
            .catch((err) => {
                console.log(err);
            });

    }, [id]);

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
                'stocks',
                formData.stocks
            );

            for (let i = 0; i < images.length; i++) {

                productData.append(
                    'images',
                    images[i]
                );

            }

            await axios.put(
                `http://localhost:5000/products/${id}`,
                productData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            alert('Product Updated');

            navigate('/');

        } catch (error) {

            console.log(error);

            alert('Update Failed');

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-10">

                <h1 className="text-3xl font-black mb-8 text-slate-800">
                    Edit Product
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border h-32"
                        required
                    />

                    <div>

                        <label className="block mb-2 font-semibold">
                            Existing Image Paths
                        </label>

                        <textarea
                            readOnly
                            value={existingImages.join('\n')}
                            className="w-full h-28 border rounded-xl p-4"
                        />

                    </div>

                    <input
                        type="file"
                        multiple
                        onChange={(e) =>
                            setImages(
                                Array.from(e.target.files)
                            )
                        }
                        className="w-full p-4 rounded-xl border"
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border"
                        required
                    />

                    <textarea
                        name="specs"
                        placeholder="Specs"
                        value={formData.specs}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border h-28"
                        required
                    />
                    <textarea
                        name="stocks"
                        placeholder="stocks"
                        value={formData.stocks}
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl border h-32"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-xl font-bold"
                    >
                        Save Changes
                    </button>

                </form>

            </div>

        </div>

    );

};

export default EditProduct;