import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from "./Loader";

function RouteLoader({ children }) {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // ⏳ 2 seconds smooth loading

    return () => clearTimeout(timer);
  }, [location.pathname]); // only when route changes

  return (
    <>
      {loading && <Loader />}
      {children}
    </>
  );
}

export default RouteLoader;
