import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditUser = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const currentUser = JSON.parse(
        localStorage.getItem('currentUser')
    );

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'user'
    });

    useEffect(() => {
        axios
            .get(`http://localhost:5000/users/${id}`)
            .then((res) => {
                setFormData({
                    username: res.data.username,
                    password: '',
                    role: res.data.role || 'user'
                });
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id]);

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
            const payload = {
                username: formData.username,
                currentUser
            };

            if (currentUser.role === 'super_admin') {
                payload.role = formData.role;
            }

            // only send password if changed
            if (formData.password.trim() !== '') {
                payload.password = formData.password;
            }

            await axios.put(
                `http://localhost:5000/users/${id}`,
                payload
            );

            alert('User Updated');

            navigate('/dashboard');

        } catch (err) {
            console.log(err);
            alert('Update Failed');
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-3">

            <div className="bg-white w-full max-w-xl rounded shadow-xl p-5">

                <h3 className="text-center font-black text-xl mb-6">
                    Edit User
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* USERNAME */}
                    <div>
                        <label className="block mb-2 font-semibold">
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
                        <label className="block mb-2 font-semibold">
                            New Password (optional)
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Leave empty to keep current password"
                            className="w-full border rounded-xl p-4"
                        />
                    </div>

                    {/* ROLE */}

                    {currentUser.role === 'super_admin' && (

                        <div>

                            <label className="block mb-2 font-semibold">
                                Role
                            </label>

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full border rounded-xl p-3"
                            >
                                <option value="user">User</option>
                                <option value="vendor">Vendor</option>
                                <option value="admin">Admin</option>
                                <option value="super_admin">
                                    Super Admin
                                </option>
                            </select>

                        </div>

                    )}

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold"
                    >
                        Save Changes
                    </button>

                </form>

            </div>

        </div>
    );
};

export default EditUser;