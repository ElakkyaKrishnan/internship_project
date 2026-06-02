import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Roles = () => {

  const [users, setUsers] = useState([]);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // FETCH USERS
  useEffect(() => {

    axios.get('http://localhost:5000/users')
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  // CHANGE ROLE
  const updateRole = async (id, role) => {

    try {

      await axios.put(
        `http://localhost:5000/users/${id}/role`,
        { role }
      );

      setUsers(prev =>
        prev.map(user =>
          user.id === id
            ? { ...user, role }
            : user
        )
      );

    } catch (err) {
      console.log(err);
    }

  };

  // ACCESS CONTROL
  if (currentUser?.role !== 'super_admin') {
    return (
      <div className="p-10 text-red-500 font-bold">
        Access Denied
      </div>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Roles Management
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Username</th>
              <th className="p-4 text-left">Current Role</th>
              <th className="p-4 text-left">Change Role</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id} className="border-t">

                <td className="p-4">{user.id}</td>

                <td className="p-4 font-semibold">
                  {user.username}
                </td>

                <td className="p-4">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-sm">
                    {user.role}
                  </span>
                </td>

                <td className="p-4">

                  <select
                    value={user.role}
                    onChange={(e) =>
                      updateRole(user.id, e.target.value)
                    }
                    className="border p-2 rounded-lg"
                  >

                    <option value="user">User</option>
                    <option value="vendor">Vendor</option>
                    <option value="admin">Admin</option>

                    {/* prevent promoting super admin easily */}
                    {user.role === 'super_admin' && (
                      <option value="super_admin">
                        Super Admin
                      </option>
                    )}

                  </select>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Roles;