import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

function UserProfile() {
  const navigate = useNavigate();

  // Original data (from backend)
  const [originalData, setOriginalData] = useState({
    id: null,
    name: "",
    email: "",
    company: "",
    joined: ""
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");       
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");   
  const [joined, setJoined] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [isChanged, setIsChanged] = useState(false);

  // 🔥 FETCH USER USING EMAIL FROM LOGIN
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const storedEmail = localStorage.getItem("userEmail");

        if (!storedEmail) {
          alert("Session expired. Please login again.");
          navigate("/login");
          return;
        }

        const response = await axiosInstance.get("/api/users/all");
        const users = response.data;

        const loggedUser = users.find(
          (u) => u.email.toLowerCase() === storedEmail.toLowerCase()
        );

        if (!loggedUser) {
          alert("User not found. Please login again.");
          navigate("/login");
          return;
        }

        setOriginalData({
          id: loggedUser.id,
          name: loggedUser.name,
          email: loggedUser.email,
          company: loggedUser.company || "TrendInsight",
          joined: "January 2026"
        });

        setName(loggedUser.name);
        setEmail(loggedUser.email);
        setCompany(loggedUser.company || "TrendInsight");
        setJoined("January 2026");

      } catch (error) {
        console.error("Profile fetch error:", error);
        alert("Error loading profile.");
      }
    };

    fetchUser();
  }, [navigate]);

  // 🔄 Detect changes
  useEffect(() => {
    if (name !== originalData.name || password !== "") {
      setIsChanged(true);
    } else {
      setIsChanged(false);
    }
  }, [name, password, originalData]);

  const styles = {
    page: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
      minHeight: "100vh"
    },

    header: {
      background: "white",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      padding: "16px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },

    logo: {
  fontSize: "20px",
  fontWeight: "700",
  color: "#111827",
  fontFamily: "'Courier New', Consolas, monospace",
  letterSpacing: "1px",
},

   container: {
  maxWidth: "800px",   // width stays same
  margin: "20px auto", // 🔽 less top & bottom
  padding: "0 24px"
},


    card: {
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
      overflow: "hidden",
      border: "1px solid #f1f5f9"
    },

    profileHeader: {
  background: "linear-gradient(135deg, #837ff0ff, #848af3ff)",
  padding: "20px 32px",
  color: "white",
  position: "relative",
  overflow: "hidden"
},


    avatar: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      background: "rgba(255,255,255,0.2)",
      border: "3px solid rgba(255,255,255,0.3)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      margin: "0 auto 8px",
      position: "relative"
    },

    avatarImage: {
      width: "54px",
      height: "54px",
      borderRadius: "50%",
      objectFit: "cover"
    },

    profileInfo: {
      textAlign: "center"
    },

    profileName: {
  fontSize: "20px",
  fontWeight: "700",
  marginBottom: "4px"
},


    profileMeta: {
      fontSize: "14px",
      opacity: "0.9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "16px",
      marginTop: "8px",
      fontWeight: "500"
    },

    formSection: {
      padding: "20px 32px"
    },

    sectionTitle: {
  fontSize: "17px",
  fontWeight: "700",
  color: "#1e293b",
  marginBottom: "18px"
},


    formGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "12px",
      marginBottom: "16px"
    },

    fieldGroup: {
      display: "flex",
      flexDirection: "column"
    },

    label: {
      fontSize: "13px",
      fontWeight: "600",
      color: "#374151",
      marginBottom: "8px",
      letterSpacing: "0.025em"
    },

    input: {
      height: "38px",
      padding: "0 12px",
      borderRadius: "10px",
      border: "2px solid #e2e8f0",
      fontSize: "14px",
      outline: "none",
      background: "white",
      transition: "all 0.2s ease",
      fontWeight: "500"
    },

    readonly: {
      background: "#f8fafc",
      color: "#64748b",
      cursor: "not-allowed"
    },

    inputFocus: {
      borderColor: "#4f46e5",
      boxShadow: "0 0 0 3px rgba(79,70,229,0.1)"
    },

    actionRow: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "12px",
      paddingTop: "12px",
      borderTop: "1px solid #f1f5f9"
    },

    editBtn: {
      height: "38px",
      padding: "0 18px",
      border: "2px solid #4f46e5",
      background: "white",
      color: "#4f46e5",
      borderRadius: "10px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.2s ease",
      letterSpacing: "0.025em"
    },

    saveBtn: {
      height: "38px",
      padding: "0 18px",
      background: isChanged ? "#4f46e5" : "#e2e8f0",
      color: isChanged ? "white" : "#64748b",
      border: "none",
      borderRadius: "10px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: isChanged ? "pointer" : "not-allowed",
      transition: "all 0.2s ease",
      letterSpacing: "0.025em"
    }
  };

  // 💾 UPDATE PROFILE USING ID
  const handleSave = async () => {
    if (!isChanged) return;

    try {
      await axiosInstance.put(`/api/users/update/${originalData.id}`, {
        name: name,
        password: password
      });

      alert("Profile updated successfully!");
      setIsEditing(false);
      setPassword("");
      setOriginalData({ ...originalData, name: name });

    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update profile.");
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      {/* HEADER */}
<div style={styles.header}>
  <div
    style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
    onClick={() => navigate("/dashboard")}
  >
    {/* TREND ICON */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#4f46e5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 17 9 11 13 15 21 7" />
      <polyline points="14 7 21 7 21 14" />
    </svg>

    <span style={styles.logo}>TrendInsight</span>
  </div>

      </div>

      {/* PROFILE CARD */}
      <div style={styles.container}>
        <div style={styles.card}>
          {/* PROFILE HEADER */}
          <div style={styles.profileHeader}>
            <div style={styles.avatar}>
              <img
                src="/profile-user.png"
                alt="Profile"
                style={styles.avatarImage}
              />
            </div>
            <div style={styles.profileInfo}>
              <div style={styles.profileName}>{name || "User"}</div>
              <div style={styles.profileMeta}>
                <span>{company}</span>
                <span>•</span>
                <span>Joined {joined}</span>
              </div>
            </div>
          </div>

          {/* FORM SECTION */}
          <div style={styles.formSection}>
            <div style={styles.sectionTitle}>Account Details</div>

            <div style={styles.formGrid}>
              {/* NAME */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    ...styles.input,
                    ...(isEditing ? {} : styles.readonly)
                  }}
                  readOnly={!isEditing}
                />
              </div>

              {/* EMAIL */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  style={{ ...styles.input, ...styles.readonly }}
                  readOnly
                />
              </div>

              {/* PASSWORD */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password (optional)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    ...styles.input,
                    ...(isEditing ? {} : styles.readonly)
                  }}
                  readOnly={!isEditing}
                />
              </div>

              {/* ORGANIZATION */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Organization</label>
                <input
                  type="text"
                  value={company}
                  style={{ ...styles.input, ...styles.readonly }}
                  readOnly
                />
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div style={styles.actionRow}>
              <button
                style={styles.editBtn}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>

              <button
                style={styles.saveBtn}
                onClick={handleSave}
                disabled={!isChanged || !isEditing}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
