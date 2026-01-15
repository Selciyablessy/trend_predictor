import React from "react";

function Loader() {
  const styles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(255,255,255,0.6)",
      backdropFilter: "blur(2px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999
    },
    spinner: {
      width: "45px",
      height: "45px",
      border: "4px solid #e5e7eb",
      borderTop: "4px solid #4f46e5",
      borderRadius: "50%",
      animation: "spin 1s linear infinite"
    }
  };

  return (
    <>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>

      <div style={styles.overlay}>
        <div style={styles.spinner}></div>
      </div>
    </>
  );
}

export default Loader;
