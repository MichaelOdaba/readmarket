import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useDispatch } from "react-redux";
import { setUser, logoutUser } from "./store/slice/userSlice";
import fetchUserDetails from "./utils/fetchUser";
import { useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./config/firebase";
import { useTheme } from "./hooks/useTheme";
import { getSessionExpiresAt } from "./services/authService";

function App() {
  const dispatch = useDispatch();
  const { theme } = useTheme();

  useEffect(() => {
    let sessionExpirationTimer: ReturnType<typeof setTimeout> | undefined;

    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const expiresAt = await getSessionExpiresAt(user);

          if (expiresAt === null || Date.now() >= expiresAt) {
            await signOut(auth);
            dispatch(logoutUser());
            return;
          }

          if (sessionExpirationTimer) clearTimeout(sessionExpirationTimer);
          sessionExpirationTimer = setTimeout(async () => {
            await signOut(auth);
            dispatch(logoutUser());
          }, expiresAt - Date.now());

          const userData = await fetchUserDetails();
          dispatch(setUser(userData));
        } catch (error) {
          // ignore fetch errors; user may not have a backend profile yet
        }
      } else {
        dispatch(logoutUser());
      }
    });

    return () => {
      if (sessionExpirationTimer) clearTimeout(sessionExpirationTimer);
      unsub();
    };
  }, [dispatch]);
  return (
    <>
      {" "}
      <div className="flex flex-col">
        <Toaster theme={theme} />

        <Header />
        <main className="h-auto w-full min-h-screen pt-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
