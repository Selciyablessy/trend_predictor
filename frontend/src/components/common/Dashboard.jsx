import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroBanner from "./HeroBanner";

function Dashboard() {
  const navigate = useNavigate();
  const [showDemoVideo, setShowDemoVideo] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const [showPlatformPopup, setShowPlatformPopup] = useState(false);
  const [hoverItem, setHoverItem] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [showAnalysis, setShowAnalysis] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Demo animation sequence
  const startDemo = () => {
    setShowDemoVideo(true);
    setUploadProgress(0);
    setAnalysisProgress(0);
    setShowAnalysis(false);
    
    const uploadInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          const analysisInterval = setInterval(() => {
            setAnalysisProgress(prev => {
              if (prev >= 100) {
                clearInterval(analysisInterval);
                setTimeout(() => setShowAnalysis(true), 500);
                return 100;
              }
              return prev + 8;
            });
          }, 120);
          return 100;
        }
        return prev + 12;
      });
    }, 100);
  };

  const styles = {
    page: {
      fontFamily: "'Inter', -apple-system, sans-serif",
      backgroundColor: "#f8fafc",
      margin: 0,
      padding: 0,
      width: "100%",
      overflowX: "hidden"
    },

    /* HEADER */
    header: {
      width: "100%",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e7eb",
      position: "sticky",
      top: 0,
      zIndex: 100
    },
    headerInner: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "18px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },
    logo: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#111827",
      fontFamily: "'Courier New', Consolas, monospace",
      letterSpacing: "1px"
    },
    nav: {
      display: "flex",
      gap: "14px",
      alignItems: "center"
    },
    navLink: {
      textDecoration: "none",
      color: "#374151",
      fontWeight: "500",
      cursor: "pointer"
    },
    headerActions: {
      display: "flex",
      gap: "10px"
    },
    navItemWrapper: {
      position: "relative",
      padding: "6px 14px",
      borderRadius: "20px",
      background: "linear-gradient(135deg, #eef2ff, #fdf2f8)",
      boxShadow: "0px 2px 6px rgba(0,0,0,0.06)",
      transition: "all 0.2s ease",
      cursor: "pointer"
    },
    navItemHover: {
      background: "linear-gradient(135deg, #e0e7ff, #fae8ff)",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
    },
    primaryBtn: {
      backgroundColor: "#4f46e5",
      color: "#ffffff",
      border: "none",
      padding: "10px 18px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500"
    },
    outlineBtn: {
      backgroundColor: "#ffffff",
      color: "#4f46e5",
      border: "1px solid #4f46e5",
      padding: "10px 18px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500"
    },
    tooltip: {
      position: "absolute",
      top: "40px",
      left: "50%",
      transform: "translateX(-50%)",
      backgroundColor: "#111827",
      color: "#ffffff",
      padding: "8px 12px",
      borderRadius: "6px",
      fontSize: "13px",
      whiteSpace: "nowrap",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.15)",
      zIndex: 200
    },
    platformPopup: {
      position: "absolute",
      top: "50px",
      left: "50%",
      transform: "translateX(-50%)",
      backgroundColor: "#ffffff",
      padding: "20px 24px",
      borderRadius: "12px",
      boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
      zIndex: 100,
      textAlign: "center",
      width: "260px"
    },
    popupTitle: {
      fontSize: "16px",
      fontWeight: "600",
      color: "#111827",
      marginBottom: "6px",
      lineHeight: "1.4"
    },
    popupText: {
      fontSize: "14px",
      color: "#4b5563",
      marginBottom: "14px",
      lineHeight: "1.5"
    },

    /* METRICS */
    metricsSection: {
      maxWidth: "1200px",
      margin: "0 auto 48px",
      padding: "0 40px"
    },
    metricsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "20px"
    },
    metricCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "24px",
      border: "1px solid #e5e7eb",
      transition: "all 0.2s ease",
      cursor: "pointer"
    },
    metricCardHover: {
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
      borderColor: "#d1d5db"
    },
    metricIcon: {
      width: "40px",
      height: "40px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      marginBottom: "12px"
    },
    metricNumber: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#111827",
      marginBottom: "4px"
    },
    metricLabel: {
      fontSize: "14px",
      color: "#6b7280",
      fontWeight: "500"
    },

    /* HERO */
    heroSection: {
      maxWidth: "1200px",
      margin: "0 auto 64px",
      padding: "0 40px",
      display: "flex",
      alignItems: "center",
      gap: "48px",
      minHeight: "400px"
    },
    heroContent: {
      flex: 1,
      opacity: heroVisible ? 1 : 0,
      transform: heroVisible ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.6s ease"
    },
    heroTitle: {
      fontSize: "36px",
      fontWeight: "700",
      color: "#111827",
      lineHeight: "1.3",
      marginBottom: "16px"
    },
    heroText: {
      fontSize: "16px",
      color: "#6b7280",
      lineHeight: "1.6",
      marginBottom: "28px",
      maxWidth: "400px"
    },
    heroButtons: {
      display: "flex",
      gap: "12px"
    },
    heroImage: {
      flex: 1,
      opacity: heroVisible ? 1 : 0,
      transform: heroVisible ? "scale(1)" : "scale(0.95)",
      transition: "all 0.6s ease 0.2s",
      textAlign: "center"
    },
    heroImg: {
      width: "100%",
      maxWidth: "360px",
      borderRadius: "12px"
    },

    /* FEATURES */
    featuresSection: {
      maxWidth: "1200px",
      margin: "0 auto 48px",
      padding: "0 40px"
    },
    featuresTitle: {
      textAlign: "center",
      fontSize: "28px",
      fontWeight: "700",
      color: "#111827",
      marginBottom: "40px"
    },
    featuresGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "24px"
    },
    featureCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "32px 24px",
      border: "1px solid #e5e7eb",
      textAlign: "center"
    },

    /* FOOTER */
    footer: {
      backgroundColor: "#1f2123",
      color: "#c2c8d5",
      padding: "32px 40px",
      textAlign: "center",
      fontSize: "14px"
    },

    /* ANIMATED DEMO MODAL */
    modal: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.9)",
      zIndex: 10000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backdropFilter: "blur(4px)"
    },
    demoContainer: {
      width: "90vw",
      maxWidth: "1000px",
      height: "75vh",
      background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
      borderRadius: "20px",
      overflow: "hidden",
      position: "relative",
      fontFamily: "'SF Mono', monospace"
    },
    demoHeader: {
      padding: "24px 32px",
      background: "rgba(15, 23, 42, 0.8)",
      borderBottom: "1px solid rgba(79, 70, 229, 0.3)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white"
    },
    closeBtn: {
      background: "rgba(255,255,255,0.1)",
      border: "none",
      borderRadius: "50%",
      width: "36px",
      height: "36px",
      color: "white",
      cursor: "pointer",
      fontSize: "18px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    demoContent: {
      height: "calc(100% - 80px)",
      padding: "40px",
      overflow: "hidden",
      position: "relative"
    },
    uploadArea: {
      width: "320px",
      height: "200px",
      border: "3px dashed rgba(79, 70, 229, 0.5)",
      borderRadius: "16px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(255, 255, 255, 0.05)",
      margin: "0 auto 32px",
      position: "relative",
      backdropFilter: "blur(10px)"
    },
    uploadImage: {
      width: "140px",
      height: "140px",
      borderRadius: "12px",
      objectFit: "cover",
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: `translate(-50%, -50%) scale(${uploadProgress / 100})`,
      opacity: uploadProgress / 100,
      transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      background: "linear-gradient(45deg, #4f46e5, #10b981)"
    },
    uploadText: {
      color: "rgba(255, 255, 255, 0.7)",
      fontSize: "14px",
      textAlign: "center",
      marginBottom: "16px"
    },
    progressBar: {
      width: "280px",
      height: "6px",
      background: "rgba(255, 255, 255, 0.1)",
      borderRadius: "3px",
      overflow: "hidden"
    },
    progressFill: {
      height: "100%",
      background: "linear-gradient(90deg, #10b981, #059669)",
      borderRadius: "3px",
      width: `${uploadProgress}%`,
      transition: "width 0.1s ease"
    },
    analysisContainer: {
      display: "flex",
      gap: "24px",
      opacity: analysisProgress / 100,
      transform: `scale(${Math.min(analysisProgress / 100, 1)})`,
      transition: "all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
    },
    analysisCard: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(20px)",
      borderRadius: "12px",
      padding: "24px",
      flex: 1,
      border: "1px solid rgba(255, 255, 255, 0.1)"
    },
    metricLabel: {
      fontSize: "12px",
      color: "rgba(255, 255, 255, 0.6)",
      marginBottom: "8px",
      textTransform: "uppercase",
      letterSpacing: "1px"
    },
    metricValue: {
      fontSize: "28px",
      fontWeight: "700",
      color: "white",
      marginBottom: "4px"
    },
    statusDots: {
      display: "flex",
      gap: "8px",
      marginTop: "16px"
    },
    statusDot: {
      width: "12px",
      height: "12px",
      borderRadius: "50%",
      background: "#6b7280"
    },
    statusDotActive: {
      background: "#10b981"
    },
    finalResults: {
      marginTop: "32px",
      padding: "32px",
      background: "rgba(16, 185, 129, 0.2)",
      borderRadius: "16px",
      border: "1px solid rgba(16, 185, 129, 0.3)",
      opacity: showAnalysis ? 1 : 0,
      transform: showAnalysis ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
      transition: "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
    }
  };

  const metrics = [
    { icon: "📊", number: "12M+", label: "Posts Analyzed", color: "#10b981" },
    { icon: "🔮", number: "98.7%", label: "Accuracy", color: "#4f46e5" },
    { icon: "📈", number: "47%", label: "Engagement", color: "#f59e0b" },
    { icon: "⚡", number: "0.2s", label: "Speed", color: "#ef4444" }
  ];

  const features = [
    { icon: "📊", title: "Smart Analytics", text: "Real-time analysis of engagement patterns across platforms." },
    { icon: "🤖", title: "AI Predictions", text: "Instant predictions on viral potential with 98.7% accuracy." },
    { icon: "⚡", title: "Fast Insights", text: "Actionable recommendations in 200ms using 12M+ dataset." }
  ];

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 17 9 11 13 15 21 7" />
              <polyline points="14 7 21 7 21 14" />
            </svg>
            <span style={styles.logo}>TrendInsight</span>
          </div>

          <nav style={styles.nav}>
            <div
              style={{
                ...styles.navItemWrapper,
                ...(hoverItem === "platform" ? styles.navItemHover : {})
              }}
              onMouseEnter={() => setHoverItem("platform")}
              onMouseLeave={() => {
                setHoverItem(null);
                setShowPlatformPopup(false);
              }}
            >
              <span style={styles.navLink} onClick={() => setShowPlatformPopup(!showPlatformPopup)}>
                Platform
              </span>
              {showPlatformPopup && (
                <div style={styles.platformPopup}>
                  <div style={styles.popupTitle}>Explore the Platform</div>
                  <div style={styles.popupText}>
                    Please login first to access analytics, predictions, and dashboards.
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                ...styles.navItemWrapper,
                ...(hoverItem === "analytics" ? styles.navItemHover : {})
              }}
              onMouseEnter={() => setHoverItem("analytics")}
              onMouseLeave={() => setHoverItem(null)}
            >
              <span style={styles.navLink}>Analytics</span>
              {hoverItem === "analytics" && (
                <div style={styles.tooltip}>
                  View engagement metrics, trend detection, and performance analytics.
                </div>
              )}
            </div>

            <div style={styles.navItemWrapper}>
              <span style={styles.navLink}>Product</span>
            </div>

            <div
              style={{
                ...styles.navItemWrapper,
                ...(hoverItem === "blog" ? styles.navItemHover : {})
              }}
              onMouseEnter={() => setHoverItem("blog")}
              onMouseLeave={() => setHoverItem(null)}
            >
              <span style={styles.navLink}>Blog</span>
              {hoverItem === "blog" && (
                <div style={styles.tooltip}>
                  Read about data science, AI trends, and social media analytics.
                </div>
              )}
            </div>
          </nav>

          <div style={styles.headerActions}>
            <button style={styles.outlineBtn} onClick={() => navigate("/login")}>
              Login
            </button>
            <button style={styles.primaryBtn} onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* METRICS */}
      <section style={styles.metricsSection}>
        <div style={styles.metricsGrid}>
          {metrics.map((metric, index) => (
            <div
              key={index}
              style={{
                ...styles.metricCard,
                ...(activeCard === index ? styles.metricCardHover : {}),
                opacity: heroVisible ? 1 : 0,
                transition: `all 0.4s ease ${index * 0.1}s`
              }}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div style={{ ...styles.metricIcon, backgroundColor: metric.color }}>
                {metric.icon}
              </div>
              <div style={styles.metricNumber}>{metric.number}</div>
              <div style={styles.metricLabel}>{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HERO */}
      <section style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Predict Social Media Trends</h1>
          <p style={styles.heroText}>
            Analyze 12M+ posts daily with AI-powered trend prediction. 
            Get instant insights on engagement and optimal posting times.
          </p>
          <div style={styles.heroButtons}>
            <button style={styles.primaryBtn} onClick={() => navigate("/signup")}>
              Start Predicting
            </button>
            <button style={styles.outlineBtn} onClick={startDemo}>
              Watch Demo
            </button>
          </div>
        </div>
        <div style={styles.heroImage}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4149/4149653.png"
            alt="Analytics"
            style={styles.heroImg}
          />
        </div>
      </section>

      {/* FEATURES */}
      <section style={styles.featuresSection}>
        <h2 style={styles.featuresTitle}>Why TrendInsight?</h2>
        <div style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} style={styles.featureCard}>
              <div style={{ 
                ...styles.metricIcon, 
                width: "48px", 
                height: "48px", 
                margin: "0 auto 16px", 
                backgroundColor: "#4f46e5" 
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#111827",
                marginBottom: "12px"
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: "15px",
                color: "#6b7280",
                lineHeight: "1.6"
              }}>
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <HeroBanner />

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          © 2026 TrendInsight. All rights reserved.
        </div>
      </footer>

      {/* ANIMATED DEMO MODAL */}
      {showDemoVideo && (
        <div 
          style={styles.modal}
          onClick={(e) => e.target === e.currentTarget && setShowDemoVideo(false)}
        >
          <div style={styles.demoContainer}>
            <div style={styles.demoHeader}>
              <div>
                <div style={{ fontSize: "18px", fontWeight: "700", marginBottom: "4px" }}>
                  AI Trend Analysis Demo
                </div>
                <div style={{ fontSize: "13px", opacity: 0.8 }}>
                  Image Upload → Neural Analysis → Prediction Results
                </div>
              </div>
              <button 
                style={styles.closeBtn}
                onClick={() => setShowDemoVideo(false)}
              >
                ×
              </button>
            </div>

            <div style={styles.demoContent}>
              <div style={styles.uploadArea}>
                <img 
                  src="https://images.unsplash.com/photo-1611593733184-49dd88e9891d?w=300&h=300&fit=crop" 
                  style={styles.uploadImage}
                  alt="Demo image"
                />
                <div style={styles.uploadText}>
                  {uploadProgress === 0 ? "📤 Upload Image" : "✅ Processing"}
                </div>
                {uploadProgress > 0 && (
                  <div style={styles.progressBar}>
                    <div style={styles.progressFill} />
                  </div>
                )}
              </div>

              <div style={styles.analysisContainer}>
                <div style={styles.analysisCard}>
                  <div style={styles.metricLabel}>Engagement Score</div>
                  <div style={styles.metricValue}>87%</div>
                  <div style={styles.statusDots}>
                    <div style={styles.statusDot} />
                    <div style={styles.statusDotActive} />
                    <div style={styles.statusDot} />
                  </div>
                </div>
                <div style={styles.analysisCard}>
                  <div style={styles.metricLabel}>Viral Potential</div>
                  <div style={styles.metricValue}>94.2%</div>
                  <div style={styles.statusDots}>
                    <div style={styles.statusDotActive} />
                    <div style={styles.statusDotActive} />
                    <div style={styles.statusDot} />
                  </div>
                </div>
                <div style={styles.analysisCard}>
                  <div style={styles.metricLabel}>Trend Score</div>
                  <div style={styles.metricValue}>92%</div>
                  <div style={styles.statusDots}>
                    <div style={styles.statusDot} />
                    <div style={styles.statusDotActive} />
                    <div style={styles.statusDotActive} />
                  </div>
                </div>
              </div>

              {showAnalysis && (
                <div style={styles.finalResults}>
                  <div style={{ fontSize: "24px", color: "#10b981", fontWeight: "700", marginBottom: "16px" }}>
                    ✅ Analysis Complete
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.9)", fontSize: "16px", lineHeight: "1.6" }}>
                    <strong>Optimal Post Time:</strong> 7:30 PM IST (Thu)<br/>
                    <strong>Recommended Hashtags:</strong> #AI #Trends #SocialMedia #Viral<br/>
                    <strong>Predicted Reach:</strong> 45K+ users
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
