import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Save, X, Shield, User as UserIcon } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { PERMISSIONS } from "../../data/permissions.js";
import { apiClient } from "../../modules/apiClient.js";

export default function AdminUsersPage() {
  const { users, addUser, updateUser, deleteUser, fetchUsers, loadingUsers, usersError, currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [filterRole, setFilterRole] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionError, setActionError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    role: "customer",
    phone: "",
    address: "",
    password: "",
    permissions: []
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesRole;
    const matchesText =
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.toLowerCase().includes(query);
    return matchesRole && matchesText;
  });

  const handleOpenModal = (user) => {
    if (user) {
      if (currentUser?.id === user.id) {
        alert("You cannot update your own account from this screen.");
        return;
      }
      setEditingUser(user);
      setFormData({
        email: user.email,
        name: user.name,
        role: user.role,
        phone: user.phone || "",
        address: user.address || "",
        password: "",
        permissions: user.permissions || []
      });
    } else {
      setEditingUser(null);
      setFormData({ email: "", name: "", role: "customer", phone: "", address: "", password: "", permissions: [] });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setActionError("");
    if (editingUser) {
      try {
        const updated = await updateUser(editingUser.id, formData);
        const currentPerms = editingUser.permissions || [];
        const nextPerms = formData.permissions || [];
        const addPermissions = nextPerms.filter((p) => !currentPerms.includes(p));
        const removePermissions = currentPerms.filter((p) => !nextPerms.includes(p));
        if (addPermissions.length || removePermissions.length) {
          await apiClient(`/api/v1/account/updatePermission/${editingUser.id}`, {
            method: "PUT",
            body: JSON.stringify({ addPermissions, removePermissions })
          });
        }
        if (updated?.permissions) {
          updated.permissions = nextPerms;
        }
      } catch (err) {
        setActionError(err.message || "Failed to update user");
        return;
      }
    } else {
      if (!formData.password) {
        alert("Password is required for new users");
        return;
      }
      try {
        const created = await addUser(formData);
        if (formData.permissions.length) {
          await apiClient(`/api/v1/account/updatePermission/${created.id}`, {
            method: "PUT",
            body: JSON.stringify({ addPermissions: formData.permissions, removePermissions: [] })
          });
        }
      } catch (err) {
        setActionError(err.message || "Failed to create user");
        return;
      }
    }
    handleCloseModal();
  };

  const handleDelete = async (userId) => {
    if (confirm("Are you sure you want to delete this user?")) {
      if (currentUser?.id === userId) {
        alert("You cannot delete your own account.");
        return;
      }
      await deleteUser(userId);
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "staff":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Users and Staff Management</h2>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700"
        >
          <Plus className="h-5 w-5" />
          Add User
        </button>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by name, email, or phone..."
          className="w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        {["all", "customer", "staff", "admin"].map((role) => (
          <button
            key={role}
            onClick={() => setFilterRole(role)}
            className={`rounded-lg px-4 py-2 capitalize transition-colors ${
              filterRole === role
                ? "bg-cyan-600 text-white"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {role} {role !== "all" && `(${users.filter((u) => u.role === role).length})`}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-lg bg-white shadow">
        {actionError && (
          <div className="border-b border-gray-200 bg-red-50 px-6 py-3 text-sm text-red-700">
            {actionError}
          </div>
        )}
        {usersError && (
          <div className="border-b border-gray-200 bg-red-50 px-6 py-3 text-sm text-red-700">
            {usersError}
          </div>
        )}
        <table className="w-full">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Joined</th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100">
                      <UserIcon className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      getRoleBadgeColor(user.role)
                    }`}
                  >
                    {user.role === "admin" && <Shield className="h-3 w-3" />}
                    {user.role}
                  </span>
                  {user.permissions?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {user.permissions.slice(0, 3).map((perm) => (
                        <span
                          key={perm}
                          className="rounded-full bg-gray-100 px-2 py-1 text-[10px] text-gray-600"
                        >
                          {perm}
                        </span>
                      ))}
                      {user.permissions.length > 3 && (
                        <span className="text-[10px] text-gray-500">
                          +{user.permissions.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  <div>{user.phone || "N/A"}</div>
                  {user.address && <div className="text-xs text-gray-500">{user.address}</div>}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.createdAt}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleOpenModal(user)}
                      className="p-2 text-cyan-600 hover:text-cyan-700"
                      title="Edit"
                      disabled={currentUser?.id === user.id}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-2 text-red-600 hover:text-red-700"
                      title="Delete"
                      disabled={currentUser?.id === user.id}
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loadingUsers && (
          <div className="border-t border-gray-200 px-6 py-4 text-sm text-gray-500">
            Loading users...
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white p-6">
              <h3 className="text-xl font-bold text-gray-900">
                {editingUser ? "Edit User" : "Add New User"}
              </h3>
              <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Role</label>
                <select
                  value={formData.role}
                  onChange={(event) => setFormData({ ...formData, role: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                  required
                >
                  <option value="customer">Customer</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Permissions</label>
                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          permissions: PERMISSIONS.map((p) => p.value)
                        }))
                      }
                      className="rounded-full bg-cyan-50 px-3 py-1 text-cyan-700 hover:bg-cyan-100"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, permissions: [] }))}
                      className="rounded-full bg-gray-100 px-3 py-1 text-gray-600 hover:bg-gray-200"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <div className="grid max-h-56 grid-cols-1 gap-2 overflow-y-auto rounded-lg border border-gray-200 p-3 sm:grid-cols-2">
                  {PERMISSIONS.map((perm) => (
                    <label key={perm.value} className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        checked={formData.permissions.includes(perm.value)}
                        onChange={(event) => {
                          const checked = event.target.checked;
                          setFormData((prev) => ({
                            ...prev,
                            permissions: checked
                              ? [...prev.permissions, perm.value]
                              : prev.permissions.filter((p) => p !== perm.value)
                          }));
                        }}
                        className="h-4 w-4 text-cyan-600"
                      />
                      {perm.label}
                    </label>
                  ))}
                </div>
              </div>

              {!editingUser && (
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(event) => setFormData({ ...formData, address: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                  rows={2}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-lg border border-gray-300 px-6 py-2 text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-cyan-600 px-6 py-2 text-white transition-colors hover:bg-cyan-700"
                >
                  <Save className="h-4 w-4" />
                  {editingUser ? "Update" : "Create"} User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
