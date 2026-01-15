import React from "react";

function DotLoader() {
  return (
    <div style={styles.overlay}>
      <div style={styles.loader}>
        <span style={{ ...styles.dot, animationDelay: "0s" }}>•</span>
        <span style={{ ...styles.dot, animationDelay: "0.2s" }}>•</span>
        <span style={{ ...styles.dot, animationDelay: "0.4s" }}>•</span>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(249,250,251,0.9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999
  },
  loader: {
    fontSize: "40px",
    fontWeight: "700",
    color: "#4f46e5",
    display: "flex",
    gap: "6px"
  },
  dot: {
    animation: "blink 1.4s infinite both"
  }
};

export default DotLoader;
