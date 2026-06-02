import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Users = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "{}"
    );

    // ROLE CHECK
    if (!['admin', 'super_admin'].includes(currentUser?.role)) {
        return (
            <div className="p-10 text-red-500 font-bold">
                Access Denied
            </div>
        );
    }

    useEffect(() => {
        axios
axios.get(
  `http://localhost:5000/users?role=${currentUser.role}`
)            .then(res => setUsers(res.data))
            .catch(err => console.log(err));
    }, []);

    // BLOCK / UNBLOCK
    const toggleBlock = async (id, blocked) => {
        await axios.put(
            `http://localhost:5000/users/${id}/block`,
            { is_blocked: !blocked }
        );

        setUsers(prev =>
            prev.map(u =>
                u.id === id
                    ? { ...u, is_blocked: !blocked }
                    : u
            )
        );
    };

    // DELETE USER
    const deleteUser = async (id) => {
        if (!window.confirm("Delete this user?")) return;

        await axios.delete(`http://localhost:5000/users/${id}`);

        setUsers(prev => prev.filter(u => u.id !== id));
    };

    return (
        <div className="p-6">

            {/* HEADER */}
            <div className="flex justify-between mb-6">
                <h2 className="text-xl font-bold">Users Management</h2>

                <button
                    onClick={() => navigate('/add-user')}
                    className="bg-emerald-600 text-white px-5 py-2 rounded-xl"
                >
                    + Add User
                </button>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="w-full">

                    <thead className="bg-slate-100">
                        <tr>
                            <th className="p-4 text-left">ID</th>
                            <th className="p-4 text-left">Username</th>
                            <th className="p-4 text-left">Status</th>
                            <th className="p-4 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-t">

                                <td className="p-4">{user.id}</td>
                                <td className="p-4 font-semibold">{user.username}</td>
                                <td className="p-4">
                                    {user.is_blocked ? "Blocked" : "Active"}
                                </td>

                                <td className="p-4 flex gap-3">

                                    {/* ✅ NAVIGATE TO EDIT PAGE */}
                                    <button
                                        onClick={() => navigate(`/edit-user/${user.id}`)}
                                        className="bg-blue-500 text-white px-3 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => toggleBlock(user.id, user.is_blocked)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    >
                                        {user.is_blocked ? "Unblock" : "Block"}
                                    </button>

                                    <button
                                        onClick={() => deleteUser(user.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    );
};

export default Users;