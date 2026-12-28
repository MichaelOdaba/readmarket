import axios, { AxiosHeaders } from "axios";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { isSessionExpired } from "../services/authService";

const customAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8009/",
  withCredentials: true, // This automatically sends HTTP-only cookies
});

// Attach Firebase ID token to Authorization header when available
customAxios.interceptors.request.use(
  async (config) => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        if (await isSessionExpired(currentUser)) {
          await signOut(auth);
          if (config.headers instanceof AxiosHeaders) {
            config.headers.delete("Authorization");
          }
          return config;
        }

        const token = await currentUser.getIdToken();
        if (!config.headers) config.headers = new AxiosHeaders();
        (config.headers as any).Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      // ignore token attach errors and allow request to proceed
    }
    return config;
  },
  (error) => Promise.reject(error)
);

customAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.data?.code === "SESSION_EXPIRED") {
      await signOut(auth);
    }
    return Promise.reject(error);
  }
);

export default customAxios;
