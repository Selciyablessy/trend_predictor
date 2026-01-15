import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid,
  LineChart, Line,
  PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  AreaChart, Area
} from "recharts";

function Graph() {
  const navigate = useNavigate();
  const [chartData, setChartData] = useState([]);

  // YOUR EXACT DATA LOGIC - UNCHANGED
  useEffect(() => {
    const fetchGraphData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:5000/graph-data");
        const data = await response.json();

        const formatted = data.platforms.map((platform, index) => ({
          platform,
          Likes: data.likes[index],
          Comments: data.comments[index],
          Shares: data.shares[index],
          Engagement: data.engagement[index]
        }));

        setChartData(formatted);
      } catch (error) {
        console.error("Graph Data Error:", error);
      }
    };

    fetchGraphData();
  }, []);

  // Fixed Pie Data + Colors
  const pieData = chartData.map((item, index) => ({
    name: item.platform.slice(0, 8), // Shorten for better display
    value: item.Likes + item.Comments + item.Shares,
    fill: ['#00ff41', '#00cc33', '#0088ff', '#ff44aa', '#ffaa00'][index % 5]
  }));

  const radarData = chartData.map(item => ({
    subject: item.platform,
    Likes: item.Likes / 100,
    Comments: item.Comments / 100,
    Shares: item.Shares / 100,
    Engagement: item.Engagement / 100
  }));

  // 🆕 CLEAN TECHNICAL LAYOUT
  const styles = {
    page: {
      fontFamily: "'SF Mono', 'Fira Code', Consolas, monospace",
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
      minHeight: "100vh",
      color: "#e2e8f0"
    },

    header: {
      background: "rgba(15, 15, 35, 0.95)",
      backdropFilter: "blur(20px)",
      padding: "20px 40px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      borderBottom: "1px solid rgba(0, 255, 65, 0.2)"
    },

    logo: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "22px",
      fontWeight: "700",
      color: "#00ff41",
      cursor: "pointer",
      padding: "12px 20px",
      borderRadius: "8px",
      background: "rgba(0, 255, 65, 0.1)",
      border: "1px solid rgba(0, 255, 65, 0.3)",
      transition: "all 0.3s ease"
    },

    dashboard: {
      maxWidth: "1600px",
      margin: "0 auto",
      padding: "40px 20px"
    },

    // Clean Card Grid
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
      gap: "24px",
      marginBottom: "32px"
    },

    fullWidthGrid: {
      gridTemplateColumns: "1fr"
    },

    card: {
      background: "rgba(20, 20, 40, 0.8)",
      backdropFilter: "blur(25px)",
      borderRadius: "16px",
      border: "1px solid rgba(0, 255, 65, 0.3)",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(0, 255, 65, 0.1)",
      overflow: "hidden",
      transition: "all 0.3s ease"
    },

    cardHover: {
      transform: "translateY(-4px)",
      boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 255, 65, 0.2)"
    },

    headerBar: {
      background: "linear-gradient(90deg, rgba(0,255,65,0.2), rgba(0,204,51,0.2), rgba(0,255,65,0.2))",
      padding: "16px 24px",
      display: "flex",
      alignItems: "center",
      gap: "16px",
      borderBottom: "1px solid rgba(0, 255, 65, 0.4)"
    },

    statusDots: {
      display: "flex",
      gap: "10px"
    },

    statusDot: {
      width: "12px",
      height: "12px",
      borderRadius: "50%",
      boxShadow: "0 0 12px currentColor"
    },

    redDot: { background: "#ff5f56" },
    amberDot: { background: "#f59e0b" },
    greenDot: { background: "#10b981" },

    chartLabel: {
      fontSize: "13px",
      fontWeight: "700",
      color: "#00ff41",
      marginLeft: "auto",
      letterSpacing: "1px",
      textTransform: "uppercase"
    },

    chartBody: {
      padding: "28px",
      height: "380px"
    },

    chartContainer: {
      height: "100%",
      width: "100%"
    },

    metrics: {
      position: "absolute",
      top: "20px",
      right: "24px",
      background: "rgba(0, 255, 65, 0.15)",
      color: "#00ff88",
      padding: "8px 16px",
      borderRadius: "8px",
      borderLeft: "4px solid #00ff41",
      fontSize: "12px",
      fontFamily: "'SF Mono', monospace",
      whiteSpace: "nowrap"
    },

    loadingState: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      color: "#00ff88",
      fontSize: "16px",
      fontWeight: "600",
      textShadow: "0 0 12px rgba(0, 255, 65, 0.5)"
    }
  };

  return (
    <div style={styles.page}>
      {/* Clean Header */}
      <div style={styles.header}>
        <div 
          style={styles.logo}
          onClick={() => navigate("/dashboard")}
          title="Dashboard"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ff41" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="3" y1="9" x2="21" y2="9"></line>
            <line x1="9" y1="21" x2="9" y2="9"></line>
            <line x1="9" y1="3" x2="21" y2="3"></line>
            <line x1="21" y1="3" x2="21" y2="15"></line>
          </svg>
          TrendInsight Analytics
        </div>
      </div>

      <div style={styles.dashboard}>
        {/* Main Charts Grid */}
        <div style={styles.grid}>
          {/* 1. Clean Bar Chart */}
          <div style={styles.card}>
            <div style={styles.headerBar}>
              <div style={styles.statusDots}>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
                <div style={{...styles.statusDot, ...styles.amberDot}}></div>
              </div>
              <div style={styles.chartLabel}>Platform Metrics</div>
            </div>
            <div style={styles.chartBody}>
              <div style={styles.metrics}>
                {chartData.length === 0 ? "Initializing..." : `${chartData.length} Platforms`}
              </div>
              <div style={styles.chartContainer}>
                {chartData.length === 0 ? (
                  <div style={styles.loadingState}>BAR ANALYSIS ACTIVE</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{left: -10}}>
                      <CartesianGrid stroke="rgba(0,255,65,0.15)" vertical={false} />
                      <XAxis dataKey="platform" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip 
                        contentStyle={{
                          background: "rgba(20,20,40,0.98)",
                          border: "1px solid rgba(0,255,65,0.5)",
                          color: "#e2e8f0",
                          borderRadius: "12px",
                          fontSize: "13px"
                        }}
                      />
                      <Bar dataKey="Likes" fill="#00ff41" radius={[6,6,0,0]} />
                      <Bar dataKey="Comments" fill="#00cc33" radius={[6,6,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* 2. FIXED Pie Chart - ✅ Tooltip Works */}
          <div style={styles.card}>
            <div style={styles.headerBar}>
              <div style={styles.statusDots}>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
              </div>
              <div style={styles.chartLabel}>Engagement Distribution</div>
            </div>
            <div style={styles.chartBody}>
              <div style={styles.metrics}>Total Interactions</div>
              <div style={styles.chartContainer}>
                {chartData.length === 0 ? (
                  <div style={styles.loadingState}>PIE SYNCHRONIZATION</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={90}
                        dataKey="value"
                        nameKey="name"
                        cornerRadius={8}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{
                          background: "rgba(20,20,40,0.98)",
                          border: "1px solid rgba(0,255,65,0.5)",
                          color: "#e2e8f0",
                          borderRadius: "12px",
                          fontSize: "13px",
                          fontWeight: "600"
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Charts */}
        <div style={styles.grid}>
          {/* 3. Line Chart */}
          <div style={styles.card}>
            <div style={styles.headerBar}>
              <div style={styles.statusDots}>
                <div style={{...styles.statusDot, ...styles.amberDot}}></div>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
              </div>
              <div style={styles.chartLabel}>Trend Lines</div>
            </div>
            <div style={styles.chartBody}>
              <div style={styles.chartContainer}>
                {chartData.length === 0 ? (
                  <div style={styles.loadingState}>LINE TRACKING</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid stroke="rgba(0,255,65,0.1)" />
                      <XAxis dataKey="platform" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{background: "rgba(20,20,40,0.98)", border: "1px solid rgba(0,255,65,0.5)", color: "#e2e8f0"}} />
                      <Line type="monotone" dataKey="Engagement" stroke="#00ff41" strokeWidth={4} dot={{r: 6, fill: "#00ff41"}} />
                      <Line type="monotone" dataKey="Likes" stroke="#ff44aa" strokeWidth={3} dot={{r: 4}} />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* 4. Radar Chart */}
          <div style={styles.card}>
            <div style={styles.headerBar}>
              <div style={styles.statusDots}>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
                <div style={{...styles.statusDot, ...styles.redDot}}></div>
              </div>
              <div style={styles.chartLabel}>Radar Profile</div>
            </div>
            <div style={styles.chartBody}>
              <div style={styles.chartContainer}>
                {chartData.length === 0 ? (
                  <div style={styles.loadingState}>RADAR SCANNING</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData.slice(-1)[0] ? radarData.slice(-1) : []}>
                      <PolarGrid stroke="rgba(0,255,65,0.2)" />
                      <PolarAngleAxis dataKey="subject" stroke="#94a3b8" />
                      <Radar name="A" dataKey="Likes" stroke="#00ff41" fill="rgba(0,255,65,0.2)" />
                      <Radar name="B" dataKey="Comments" stroke="#00cc33" fill="rgba(0,204,51,0.2)" />
                      <Radar name="C" dataKey="Shares" stroke="#0088ff" fill="rgba(0,136,255,0.2)" />
                      <Tooltip contentStyle={{background: "rgba(20,20,40,0.98)", border: "1px solid rgba(0,255,65,0.5)", color: "#e2e8f0"}} />
                    </RadarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full Width Area Chart */}
        <div style={{...styles.grid, ...styles.fullWidthGrid}}>
          <div style={styles.card}>
            <div style={styles.headerBar}>
              <div style={styles.statusDots}>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
                <div style={{...styles.statusDot, ...styles.greenDot}}></div>
              </div>
              <div style={styles.chartLabel}>Engagement Heatmap</div>
            </div>
            <div style={{...styles.chartBody, height: "420px"}}>
              <div style={styles.chartContainer}>
                {chartData.length === 0 ? (
                  <div style={styles.loadingState}>HEATMAP COMPUTING</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <CartesianGrid stroke="rgba(0,255,65,0.15)" />
                      <XAxis dataKey="platform" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{background: "rgba(20,20,40,0.98)", border: "1px solid rgba(0,255,65,0.5)", color: "#e2e8f0"}} />
                      <Area type="monotone" dataKey="Engagement" stroke="#00ff41" fill="rgba(0,255,65,0.25)" />
                      <Area type="monotone" dataKey="Likes" stroke="#ff44aa" fill="rgba(255,68,170,0.2)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graph;
