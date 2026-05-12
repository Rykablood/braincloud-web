import { useAuthStore } from "@/store/auth.store";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";

export default function AuthLayout() {
  const { accessToken } = useAuthStore();
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (!accessToken) {
        setIsChecking(false);
        return;
      }

      try {
        const payload = JSON.parse(atob(accessToken.split(".")[1]));
        const isExpired = payload.exp * 1000 < Date.now();
        if (isExpired) {
          useAuthStore.getState().logout();
        }
      } catch {
        useAuthStore.getState().logout();
      }
      setIsChecking(false);
    };

    checkAuth();
  }, [accessToken]);

  if (isChecking) {
    return <div>Загрузка...</div>;
  }

  if (!accessToken) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
