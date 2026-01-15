import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DotLoader from "../Load/DotLoader";
import axiosInstance from "../../api/axiosInstance";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");   // 🔔 NEW

  const styles = {
    page: {
      fontFamily: "Segoe UI, sans-serif",
      backgroundColor: "#f8fafc",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    },

    card: {
      width: "440px",
      backgroundColor: "#ffffff",
      padding: "40px",
      borderRadius: "12px",
      boxShadow: "0px 6px 18px rgba(0,0,0,0.1)"
    },

    title: {
      fontSize: "26px",
      fontWeight: "600",
      color: "#111827",
      textAlign: "center",
      marginBottom: "10px"
    },

    subtitle: {
      fontSize: "14px",
      color: "#6b7280",
      textAlign: "center",
      marginBottom: "30px"
    },

    fieldGroup: {
      display: "flex",
      flexDirection: "column",
      marginBottom: "12px"
    },

    label: {
      fontSize: "13px",
      fontWeight: "500",
      color: "#374151",
      marginBottom: "6px"
    },

    input: {
      padding: "10px 12px",
      borderRadius: "6px",
      border: "1px solid #d1d5db",
      fontSize: "14px",
      outline: "none"
    },

    button: {
      width: "100%",
      backgroundColor: "#4f46e5",
      color: "#ffffff",
      border: "none",
      padding: "12px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "15px",
      marginTop: "10px"
    },

    footerText: {
      textAlign: "center",
      fontSize: "13px",
      color: "#6b7280",
      marginTop: "20px"
    },

    link: {
      color: "#4f46e5",
      fontWeight: "500",
      cursor: "pointer"
    },

    closeBtn: {
      position: "absolute",
      top: "15px",
      right: "15px",
      background: "transparent",
      border: "none",
      fontSize: "18px",
      cursor: "pointer",
      color: "#6b7280"
    },

    // 🔔 ERROR BOX
    errorBox: {
      backgroundColor: "#fee2e2",
      color: "#991b1b",
      padding: "10px 12px",
      borderRadius: "6px",
      fontSize: "13px",
      marginBottom: "15px",
      textAlign: "center"
    }
  };

  // 🔥 CONNECTED TO BACKEND
  const handleSignup = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      await axiosInstance.post("/api/auth/signup", {
        name: name,
        email: email,
        password: password
      });

      alert("Signup successful! Please login.");
      navigate("/login");

    } catch (error) {
      console.error("Signup error:", error);

      if (error.response && error.response.data) {
        // 👇 SHOW BACKEND MESSAGE
        setErrorMsg(error.response.data);

      } else {
        setErrorMsg("Server error. Try again later.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {loading && <DotLoader />}

      <div style={{ ...styles.card, position: "relative" }}>
        <button
          style={styles.closeBtn}
          onClick={() => navigate("/")}
        >
          ✕
        </button>

        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join TrendInsight and start analyzing trends</p>

        {/* 🔔 ERROR MESSAGE */}
        {errorMsg && (
          <div style={styles.errorBox}>
            {errorMsg}
            {errorMsg.toLowerCase().includes("email") && (
              <div style={{ marginTop: "6px" }}>
                Already have an account!!{" "}
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSignup}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
