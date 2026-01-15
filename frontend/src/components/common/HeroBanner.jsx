import React, { useState, useEffect } from "react";

const banners = [
  "/images/banner1.png",
  "/images/banner2.png",
  "/images/banner3.png",
];

function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const styles = {
    wrapper: {
      position: "relative",
      width: "100vw",
      height: "400px",
      marginLeft: "calc(-50vw + 50%)",
      overflow: "hidden",
      backgroundColor: "#eadde8ff"
    },

    image: {
      position: "absolute",
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 1s ease-in-out, opacity 1s ease-in-out"
    },

    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.4)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "#ffffff",
      textAlign: "center",
      padding: "0 20px"
    },

    title: {
      fontSize: "42px",
      fontWeight: "700",
      letterSpacing: "2px",
      color: "#ffffff",
      marginBottom: "10px"
    },

    subtitle: {
      fontSize: "18px",
      color: "#f3f4f6"
    }
  };

  return (
    <div style={styles.wrapper}>
      {banners.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Banner ${index}`}
          style={{
            ...styles.image,
            transform:
              index === current
                ? "translateX(0%)"
                : index < current
                ? "translateX(-100%)"
                : "translateX(100%)",
            opacity: index === current ? 1 : 0
          }}
        />
      ))}

     {/* TEXT OVERLAY */}
<div style={styles.overlay}>
  <h2 style={styles.title}>
    Know What Will Trend Before It Goes Viral
  </h2>
  <p style={styles.subtitle}>
    Powered by data science to analyze patterns, predict engagement, and maximize content performance.
  </p>
</div>
    </div>
  );
}

export default HeroBanner;
