import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddUser = () => {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "{}"
    );

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'user'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                'http://localhost:5000/admin/add-user',
                formData
            );

            alert('User Added Successfully');

            navigate('/dashboard');

        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message ||
                'Failed to add user'
            );
        }
    };

    // 🔒 ONLY SUPER ADMIN CAN SEE ADMIN OPTION
    const canCreateAdmin = currentUser?.role === 'super_admin';

    return (
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

            <div className="bg-white w-full max-w-xl rounded-3xl shadow-xl p-10">

                <h3 className="text-xl text-center font-black text-slate-800 mb-8">
                    Add User
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* USERNAME */}
                    <div>
                        <label className="block my-2 mx-2 font-semibold">
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full border rounded-xl p-4"
                            required
                        />
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label className="block my-2 mx-2 font-semibold">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full border rounded-xl p-4"
                            required
                        />
                    </div>

                    {/* ROLE SELECT */}
                    <div>
                        <label className="block my-2 mx-2 font-semibold">
                            Role
                        </label>

                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="border p-3 rounded-xl w-full"
                        >
                            <option value="user">User</option>
                            <option value="vendor">Vendor</option>

                            {canCreateAdmin && (
                                <option value="admin">Admin</option>
                            )}
                        </select>
                    </div>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold transition"
                    >
                        Add User
                    </button>

                </form>

            </div>

        </div>
    );
};

export default AddUser;