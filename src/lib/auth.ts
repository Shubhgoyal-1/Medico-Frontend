import axios from "axios";

export const AUTH_CHANGED_EVENT = "medico-auth-changed";

export function notifyAuthChanged() {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
  sessionStorage.removeItem("doctor_profile");
  notifyAuthChanged();
}

/** HTTP status of a failed request, or undefined for network/non-HTTP errors. */
export function apiErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

/** Best user-facing message for a failed request: the server's `message` if it sent one, else `fallback`. */
export function apiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const message = (error.response?.data as { message?: unknown } | undefined)?.message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}

/**
 * Global axios auth handling (runs in every build):
 * - sends the stored token as a Bearer header, for browsers that block the cross-site auth cookie;
 * - drops the stored session when the server rejects it (401) on the global axios instance.
 * Login/register calls are skipped: a 401 there means wrong credentials, not an expired session.
 */
export function installAuthInterceptor() {
  axios.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
  axios.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        const url = error.config?.url || "";
        if (!url.includes("login") && !url.includes("register")) {
          localStorage.removeItem("token");
          localStorage.removeItem("userRole");
        }
      }
      return Promise.reject(error);
    }
  );
}
