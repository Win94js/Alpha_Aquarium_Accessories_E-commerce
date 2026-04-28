const getBaseUrl = () => {
  return import.meta.env.VITE_API_URL || "http://localhost:5030";
};

const buildOptions = (options) => ({
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
    ...(options.headers || {})
  },
  ...options
});

let refreshPromise = null;
let refreshBlocked = false;

const isRefreshEndpoint = (path) => path === "/api/v1/account/refresh";
const notifyUnauthorized = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("auth:unauthorized"));
  }
};

const tryRefreshToken = async () => {
  if (refreshBlocked) {
    return false;
  }

  if (!refreshPromise) {
    refreshPromise = request("/api/v1/account/refresh", { method: "POST" })
      .then((refreshResponse) => {
        if (!refreshResponse.ok) {
          refreshBlocked = true;
          return false;
        }
        refreshBlocked = false;
        return true;
      })
      .catch(() => {
        refreshBlocked = true;
        return false;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

const request = async (path, options) => {
  const response = await fetch(`${getBaseUrl()}${path}`, buildOptions(options));
  return response;
};

export const resetAuthRefreshState = () => {
  refreshBlocked = false;
};

export const apiClient = async (path, options = {}) => {
  let response = await request(path, options);

  if (response.status === 401 && !isRefreshEndpoint(path)) {
    const didRefresh = await tryRefreshToken();
    if (didRefresh) {
      response = await request(path, options);
    } else {
      notifyUnauthorized();
    }
  }

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const fieldErrors = payload?.errors && typeof payload.errors === "object"
      ? Object.values(payload.errors).filter(Boolean)
      : [];
    const message = payload.message || fieldErrors[0] || "Request failed";
    const error = new Error(message);
    error.status = response.status;
    error.payload = payload;

    if (response.status === 401 || response.status === 403) {
      alert(message);
    }
    throw error;
  }

  return response.json();
};
