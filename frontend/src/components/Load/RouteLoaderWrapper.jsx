import React, { useEffect, useState } from "react";
import Loader from "./Loader";

function RouteLoaderWrapper({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds loader

    return () => clearTimeout(timer);
  }, []);

  return loading ? <Loader /> : children;
}

export default RouteLoaderWrapper;
