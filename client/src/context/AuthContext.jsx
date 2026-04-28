import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiClient, resetAuthRefreshState } from "../modules/apiClient.js";
import { mapUserFromApi, roleLabelToNumber } from "../modules/dataMappers.js";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState("");

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  useEffect(() => {
    const handleUnauthorized = () => {
      setCurrentUser(null);
    };
    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = async (email, password) => {
    resetAuthRefreshState();
    const data = await apiClient("/api/v1/account/signin", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    const user = mapUserFromApi(data);
    setCurrentUser(user);
    return true;
  };

  const logout = async () => {
    try {
      await apiClient("/api/v1/account/logout");
    } catch (err) {
      // ignore logout errors
    }
    resetAuthRefreshState();
    setCurrentUser(null);
  };

  const register = async (email, password, name) => {
    resetAuthRefreshState();
    const payload = {
      name,
      email,
      password,
      cPassword: password
    };
    const data = await apiClient("/api/v1/account/signup/admin", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const user = mapUserFromApi(data);
    setCurrentUser(user);
    return true;
  };

  const updateProfile = async (userId, updates) => {
    if (!currentUser || currentUser.id !== userId) return false;
    const payload = {
      name: updates.name,
      email: updates.email,
      phoneNumber: updates.phone,
      address: updates.address ? { street: updates.address } : undefined
    };
    const data = await apiClient("/api/v1/account/user/update-profile", {
      method: "PUT",
      body: JSON.stringify(payload)
    });
    const updatedUser = mapUserFromApi(data.user || data);
    setCurrentUser(updatedUser);
    return true;
  };

  const fetchUsers = async () => {
    setLoadingUsers(true);
    setUsersError("");
    try {
      const data = await apiClient("/api/v1/account/users?limit=100");
      const list = Array.isArray(data.data) ? data.data.map(mapUserFromApi) : [];
      setUsers(list);
    } catch (err) {
      setUsersError(err.message || "Failed to load users");
    } finally {
      setLoadingUsers(false);
    }
  };

  const addUser = async (user) => {
    const payload = {
      name: user.name,
      email: user.email,
      password: user.password,
      cPassword: user.password,
      userRole: roleLabelToNumber(user.role)
    };
    const data = await apiClient("/api/v1/account/signup/user", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const created = mapUserFromApi(data);
    setUsers((prev) => [created, ...prev]);
    return created;
  };

  const updateUser = async (userId, updates) => {
    const payload = {
      name: updates.name,
      email: updates.email,
      phoneNumber: updates.phone,
      address: updates.address ? { street: updates.address } : undefined,
      userRole: roleLabelToNumber(updates.role)
    };
    const data = await apiClient(`/api/v1/account/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
    const updated = mapUserFromApi(data.user || data);
    setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
    return updated;
  };

  const deleteUser = async (userId) => {
    await apiClient("/api/v1/account/delete", {
      method: "DELETE",
      body: JSON.stringify({ deleteUserIds: [userId] })
    });
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  const getStaffUsers = () => {
    return users.filter((u) => u.role === "staff" || u.role === "admin");
  };

  const isAdmin = useMemo(() => {
    return currentUser?.role === "admin" || currentUser?.role === "staff";
  }, [currentUser]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        login,
        logout,
        register,
        updateProfile,
        addUser,
        updateUser,
        deleteUser,
        getStaffUsers,
        fetchUsers,
        loadingUsers,
        usersError,
        isAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
