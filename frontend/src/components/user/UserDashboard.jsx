import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../Load/Loader";

function UserDashboard() {
  const navigate = useNavigate();
  const [platform, setPlatform] = useState("Instagram");
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [mode, setMode] = useState("before");
  const [likes, setLikes] = useState("");
  const [comments, setComments] = useState("");
  const [shares, setShares] = useState("");
  const [result, setResult] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // 🌟 LIVE ANIMATED STATS
  const [liveStats, setLiveStats] = useState({
    totalPredictions: 128,
    successRate: 87,
    topPlatform: "Instagram"
  });

  // Live counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        totalPredictions: Math.max(120, prev.totalPredictions + (Math.random() > 0.5 ? 1 : -1)),
        successRate: Math.max(82, Math.min(94, prev.successRate + (Math.random() - 0.5) * 3)),
        topPlatform: ["Instagram", "Twitter", "YouTube"][Math.floor(Math.random() * 3)]
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 2000);
  };

  // Scanner Animation
  useEffect(() => {
    if (!file || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 300;
    
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 300, 300);
       
      let scanY = 0;
      const scanInterval = setInterval(() => {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
        ctx.fillRect(0, 0, 300, 300);
        
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(0, scanY, 300, 2);
        ctx.shadowColor = '#3b82f6';
        ctx.shadowBlur = 15;
        ctx.fillRect(0, scanY, 300, 2);
        ctx.shadowBlur = 0;
        
        scanY += 3;
        if (scanY > 300) {
          clearInterval(scanInterval);
          setScanning(false);
        }
      }, 60);
    };
    img.src = URL.createObjectURL(file);
  }, [file]);

  const styles = {
    page: {
      fontFamily: "Segoe UI, sans-serif",
      background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
      minHeight: "100vh",
      padding: 0,
      position: "relative"
    },

    header: {
      backgroundColor: "#ffffff",
      padding: "14px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #e5e7eb"
    },

    logo: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#111827",
      fontFamily: "'Courier New', Consolas, monospace",
      letterSpacing: "1px",
    },

    searchBox: {
      flex: 1,
      display: "flex",
      justifyContent: "center"
    },

    searchWrapper: {
      position: "relative",
      width: "320px"
    },

    searchIcon: {
      position: "absolute",
      top: "50%",
      left: "12px",
      transform: "translateY(-50%)",
      width: "16px",
      height: "16px",
      color: "#9ca3af",
      pointerEvents: "none"
    },

    searchInput: {
      width: "100%",
      padding: "8px 14px 8px 36px",
      borderRadius: "20px",
      border: "1px solid #d1d5db",
      fontSize: "14px",
      outline: "none",
      color: "#111827"
    },

    headerRight: {
      position: "relative",
      display: "flex",
      alignItems: "center"
    },

    headerAvatar: {
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      objectFit: "cover",
      cursor: "pointer",
      border: "2px solid #4f46e5"
    },

    dropdown: {
      position: "absolute",
      top: "48px",
      right: "0",
      backgroundColor: "#ffffff",
      borderRadius: "8px",
      boxShadow: "0px 6px 16px rgba(0,0,0,0.12)",
      minWidth: "160px",
      zIndex: 10,
      overflow: "hidden"
    },

    dropdownItem: {
      padding: "10px 14px",
      fontSize: "14px",
      color: "#111827",
      cursor: "pointer",
      borderBottom: "1px solid #e5e7eb",
      backgroundColor: "#ffffff",
      transition: "background-color 0.2s ease"
    },

    dropdownItemHover: {
      backgroundColor: "#f3f4f6"
    },

    container: {
      padding: "40px 20px",
      maxWidth: "1200px",
      margin: "0 auto"
    },

    // 🌟 LIVE ANIMATED STAT CARDS
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "20px",
      marginBottom: "30px"
    },

    liveStatCard: {
      background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(248,250,252,0.7))",
      border: "1px solid rgba(59, 130, 246, 0.2)",
      padding: "24px",
      borderRadius: "16px",
      textAlign: "center",
      boxShadow: "0 8px 32px rgba(59, 130, 246, 0.15)",
      backdropFilter: "blur(15px)",
      position: "relative",
      overflow: "hidden",
      transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      cursor: "default"
    },

    liveStatGlow: {
      position: "absolute",
      top: "-50%",
      left: "-50%",
      width: "200%",
      height: "200%",
      background: "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)",
      animation: "pulseGlow 3s ease-in-out infinite",
      pointerEvents: "none"
    },

    statTitle: {
      fontSize: "12px",
      color: "#64748b",
      marginBottom: "12px",
      fontFamily: "'SF Mono', monospace",
      textTransform: "uppercase",
      letterSpacing: "1px",
      fontWeight: "600"
    },

    liveStatValue: {
      fontSize: "28px",
      fontWeight: "800",
      background: "linear-gradient(45deg, #3b82f6, #1d4ed8, #7c3aed)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "8px",
      fontFamily: "'SF Mono', monospace",
      position: "relative"
    },

    platformIcon: {
      width: "36px",
      height: "36px",
      borderRadius: "10px",
      margin: "0 auto 12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "14px",
      fontWeight: "700",
      boxShadow: "0 4px 16px rgba(59, 130, 246, 0.3)",
      transition: "all 0.3s ease"
    },

    mainSection: {
      background: "rgba(255, 255, 255, 0.95)",
      border: "1px solid #e2e8f0",
      borderRadius: "16px",
      padding: "30px",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
      backdropFilter: "blur(20px)"
    },

    sectionTitle: {
      fontSize: "18px",
      background: "linear-gradient(45deg, #3b82f6, #1d4ed8)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "25px",
      fontFamily: "'SF Mono', monospace",
      fontWeight: "700",
      letterSpacing: "0.5px"
    },

    formGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "16px",
      marginBottom: "20px"
    },

    formGroup: {
      display: "flex",
      flexDirection: "column"
    },

    label: {
      fontSize: "12px",
      color: "#374151",
      marginBottom: "8px",
      fontFamily: "'SF Mono', monospace",
      fontWeight: "500"
    },

    input: {
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
      fontSize: "13px",
      background: "rgba(248, 250, 252, 0.8)",
      color: "#1e293b",
      fontFamily: "'SF Mono', monospace",
      transition: "all 0.2s ease",
      boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)"
    },

    imageScanner: {
      position: "relative",
      width: "100%",
      height: "220px",
      border: "2px solid #bfdbfe",
      borderRadius: "12px",
      background: "linear-gradient(145deg, #f8fafc, #e2e8f0)",
      overflow: "hidden",
      margin: "12px 0",
      boxShadow: "0 4px 20px rgba(59, 130, 246, 0.1)"
    },

    canvas: {
      width: "100%",
      height: "100%",
      display: "block",
      borderRadius: "10px"
    },

    scanStatus: {
      position: "absolute",
      top: "12px",
      left: "12px",
      color: "#3b82f6",
      fontSize: "11px",
      fontFamily: "'SF Mono', monospace",
      fontWeight: "600",
      background: "rgba(59, 130, 246, 0.1)",
      padding: "6px 10px",
      borderRadius: "6px",
      border: "1px solid #bfdbfe"
    },

    predictBtn: {
      background: "linear-gradient(45deg, #3b82f6, #1d4ed8)",
      color: "#ffffff",
      border: "none",
      padding: "14px",
      borderRadius: "10px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "700",
      fontFamily: "'SF Mono', monospace",
      width: "100%",
      boxShadow: "0 8px 25px rgba(59, 130, 246, 0.3)",
      transition: "all 0.3s ease"
    },

    predictBtnHover: {
      transform: "translateY(-2px)",
      boxShadow: "0 12px 35px rgba(59, 130, 246, 0.4)"
    },

    resultBox: {
      marginTop: "24px",
      padding: "20px",
      borderRadius: "12px",
      background: "linear-gradient(145deg, #eff6ff, #dbeafe)",
      borderLeft: "4px solid #3b82f6",
      color: "#1e40af",
      fontFamily: "'SF Mono', monospace",
      boxShadow: "0 4px 20px rgba(59, 130, 246, 0.1)"
    }
  };

  const handlePredict = async () => {
    if (!file) {
      alert("Please upload an image first");
      return;
    }
    if (!caption) {
      alert("Please enter a caption");
      return;
    }
    if (mode === "after" && (!likes || !comments || !shares)) {
      alert("Please enter likes, comments and shares for After Posting mode");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("image", file);
    formData.append("caption", caption);
    formData.append("platform", platform);
    formData.append("post_type", "Image");
    formData.append("day", "Friday");
    formData.append("sentiment_score", "neutral");

    if (mode === "after") {
      formData.append("likes", likes);
      formData.append("comments", comments);
      formData.append("shares", shares);
    }

    const endpoint = mode === "before" ? "http://127.0.0.1:5000/predict_before" : "http://127.0.0.1:5000/predict_post";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      const finalResult = {
        trend: data.trend_level,
        engagement: data.expected_engagement,
        predictedLikes: data.predicted_likes ?? likes,
        predictedComments: data.predicted_comments ?? comments,
        predictedShares: data.predicted_shares ?? shares,
        recommendation: data.ai_insight || "AI analysis not available at the moment."
      };
      setResult(finalResult);
    } catch (error) {
      console.error("Prediction Error:", error);
      alert("Backend not responding. Make sure Flask is running.");
    }

    setLoading(false);
  };

  const handleImageUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setScanning(true);
      setFile(uploadedFile);
    }
  };

  const handleSearch = () => {
    if (search.trim() === "") return;
    setSearchHistory((prev) => [...prev, search]);
    console.log("Search History:", searchHistory);
  };

  const getPlatformIcon = (platform) => {
    const icons = {
      Instagram: "📸",
      Twitter: "🐦",
      YouTube: "🎥"
    };
    return icons[platform] || "📱";
  };

  return (
    <div style={styles.page}>
      {loading && <Loader />}
      
      {/* HEADER */}
      <div style={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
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
{/*
       <div style={styles.searchBox}>
          <div style={styles.searchWrapper}>
            <svg
              style={styles.searchIcon}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35m1.85-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search predictions, platforms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              style={styles.searchInput}
            />
          </div>
        </div>
*/}
        <div style={styles.headerRight}>
          <button
            style={{
              backgroundColor: "#ffffff",
              color: "#4f46e5",
              border: "1px solid #4f46e5",
              padding: "8px 14px",
              borderRadius: "18px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginRight: "12px"
            }}
            onClick={() => navigate("/graph")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#4f46e5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 3v18m4-12v12m4-8v8M7 13v8M3 9v12"
              />
            </svg>
            Graph
          </button>
          
          <img
            src="/profile-user.png"
            alt="Profile"
            style={styles.headerAvatar}
            onClick={() => setShowMenu(!showMenu)}
          />

          {showMenu && (
            <div style={styles.dropdown}>
              <div 
                style={styles.dropdownItem} 
                onClick={() => {
                  setShowMenu(false);
                  navigate("/profile");
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#374151">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Profile Settings
                </span>
              </div>

              <div 
                style={styles.dropdownItem} 
                onClick={() => {
                  setShowMenu(false);
                  navigate("/chatbot", { state: { history: searchHistory } });
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="16"
  height="16"
  fill="none"
  viewBox="0 0 24 24"
  stroke="#374151"
>
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    d="M9.75 9.75h.008v.008H9.75V9.75zm4.5 0h.008v.008h-.008V9.75zM12 15c1.657 0 3-1.343 3-3H9c0 1.657 1.343 3 3 3z"
  />
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4v8z"
  />

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Chatbox
                </span>
              </div>

              <div
                style={{ 
                  ...styles.dropdownItem, 
                  borderBottom: "none", 
                  color: "#ef4444" 
                }}
                onClick={() => {
                  setShowMenu(false);
                  handleLogout();
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#ef4444">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                  </svg>
                  Logout
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.container}>
        {/* 🌟 LIVE ANIMATED STAT CARDS */}
        <div style={styles.statsGrid}>
          {/* Total Predictions */}
          <div style={styles.liveStatCard}>
            <div style={styles.liveStatGlow}></div>
            <div style={styles.statTitle}>Total Predictions</div>
            <div style={styles.liveStatValue}>{liveStats.totalPredictions.toLocaleString()}</div>
            <div style={{ color: "#64748b", fontSize: "12px" }}>+{Math.floor(Math.random() * 5)} today</div>
          </div>

          {/* Success Rate */}
          <div style={styles.liveStatCard}>
            <div style={styles.liveStatGlow}></div>
            <div style={styles.statTitle}>Success Rate</div>
            <div style={styles.liveStatValue}>{liveStats.successRate}%</div>
            <div style={{ color: "#10b981", fontSize: "12px", fontWeight: "600" }}>Trending ↑</div>
          </div>

          {/* Top Platform */}
          <div style={styles.liveStatCard}>
            <div style={styles.liveStatGlow}></div>
            <div style={styles.platformIcon}>{getPlatformIcon(liveStats.topPlatform)}</div>
            <div style={styles.statTitle}>Top Platform</div>
            <div style={styles.liveStatValue}>{liveStats.topPlatform}</div>
          </div>
        </div>

        {/* MAIN FORM SECTION */}
        <div style={styles.mainSection}>
          <div style={styles.sectionTitle}>AI Trend Analyzer</div>

          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Prediction Mode</label>
              <select style={styles.input} value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="before">Before Posting</option>
                <option value="after">After Posting</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Platform</label>
              <select style={styles.input} value={platform} onChange={(e) => setPlatform(e.target.value)}>
                <option>Instagram</option>
                <option>Twitter</option>
                <option>YouTube</option>
              </select>
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Caption</label>
            <input
              type="text"
              style={styles.input}
              placeholder="Enter your caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Upload Image</label>
            <input
              type="file"
              ref={fileInputRef}
              style={{ ...styles.input, padding: "10px" }}
              accept="image/*"
              onChange={handleImageUpload}
            />
            {file && (
              <div style={styles.imageScanner}>
                <div style={styles.scanStatus}>
                  {scanning ? "SCANNING IMAGE..." : "IMAGE PROCESSED ✓"}
                </div>
                <canvas ref={canvasRef} style={styles.canvas} />
              </div>
            )}
          </div>

          {mode === "after" && (
            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Likes</label>
                <input type="number" style={styles.input} value={likes} onChange={(e) => setLikes(e.target.value)} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Comments</label>
                <input type="number" style={styles.input} value={comments} onChange={(e) => setComments(e.target.value)} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Shares</label>
                <input type="number" style={styles.input} value={shares} onChange={(e) => setShares(e.target.value)} />
              </div>
            </div>
          )}

          <button 
            style={styles.predictBtn} 
            onClick={handlePredict}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            🚀 EXECUTE ANALYSIS
          </button>

          {result && (
            <div style={styles.resultBox}>
              <p><strong>TREND LEVEL:</strong> {result.trend}</p>
              <p><strong>ENGAGEMENT:</strong> {result.engagement}</p>
              <p><strong>LIKES:</strong> {result.predictedLikes}</p>
              <p><strong>COMMENTS:</strong> {result.predictedComments}</p>
              <p><strong>SHARES:</strong> {result.predictedShares}</p>
              <p><strong>AI INSIGHT:</strong> {result.recommendation}</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        
        @keyframes scanGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.5); }
        }
        
        .imageScanner {
          animation: scanGlow 2s ease-in-out infinite;
        }
        
        ${Object.keys(styles.platformIcon).map(() => `
          .liveStatCard:hover {
            transform: translateY(-4px);
          }
        `)}
      `}</style>
    </div>
  );
}

export default UserDashboard;
