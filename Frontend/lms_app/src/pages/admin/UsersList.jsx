import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../../api/admin.api";

const UsersList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    let mounted = true;

    const loadUsers = async () => {
      const data = await getAllUsers();
      if (mounted) setUsers(data);
    };

    loadUsers();
    return () => (mounted = false);
  }, []);

  const removeUser = async (id) => {
    if (!confirm("Are you sure?")) return;
    await deleteUser(id);
    const data = await getAllUsers();
    setUsers(data);
  };

  return (
    <div className="card overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">
        All Users
      </h2>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b text-sm text-gray-600">
            <th className="py-2">Name</th>
            <th className="py-2">Email</th>
            <th className="py-2">Role</th>
            <th className="py-2 text-right">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr
              key={u._id}
              className="border-b hover:bg-slate-50"
            >
              <td className="py-3">{u.fullName}</td>
              <td className="py-3">{u.email}</td>
              <td className="py-3 capitalize">{u.role}</td>
              <td className="py-3 text-right">
                <button
                  className="text-red-600 text-sm font-medium cursor-pointer hover:underline"
                  onClick={() => removeUser(u._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersList;
