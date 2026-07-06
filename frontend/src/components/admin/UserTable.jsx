import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";

const roleColors = {
  admin: "bg-plum text-cream",
  seller: "bg-butter-dark text-plum-dark",
  buyer: "bg-lilac text-plum-dark",
};

const UserTable = ({ users, onRoleChange, onDelete }) => {
  const [busyId, setBusyId] = useState(null);

  const handleRoleChange = async (id, role) => {
    setBusyId(id);
    await onRoleChange(id, role);
    setBusyId(null);
  };

  return (
    <div className="glass-card overflow-x-auto">
      <table className="w-full text-sm min-w-[600px]">
        <thead>
          <tr className="text-left text-plum-dark/60 border-b border-plum/10">
            <th className="px-6 py-4 font-medium">Name</th>
            <th className="px-6 py-4 font-medium">Email</th>
            <th className="px-6 py-4 font-medium">Role</th>
            <th className="px-6 py-4 font-medium">Joined</th>
            <th className="px-6 py-4 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="border-b border-plum/5 last:border-0">
              <td className="px-6 py-4 font-medium text-plum-dark">{u.name}</td>
              <td className="px-6 py-4 text-plum-dark/70">{u.email}</td>
              <td className="px-6 py-4">
                <select
                  value={u.role}
                  disabled={busyId === u._id}
                  onChange={(e) => handleRoleChange(u._id, e.target.value)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 outline-none capitalize ${roleColors[u.role]}`}
                >
                  <option value="buyer">buyer</option>
                  <option value="seller">seller</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td className="px-6 py-4 text-plum-dark/60 font-mono text-xs">
                {new Date(u.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => onDelete(u._id)}
                  aria-label={`Delete ${u.name}`}
                  className="p-2 rounded-full hover:bg-rose-light text-plum-dark/50 transition-colors"
                >
                  <FiTrash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
