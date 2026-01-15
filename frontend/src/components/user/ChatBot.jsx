import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ChatBot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([
    "What's the best posting time?",
    "How to improve engagement?",
    "Recommended hashtags?",
    "Caption optimization tips",
    "Current trends"
  ]);
  const [selectedSuggestion, setSelectedSuggestion] = useState("");
  const [stats, setStats] = useState({
    accuracy: 98.7,
    predictions: 12456,
    activeUsers: 892
  });
  const chatEndRef = useRef(null);

  // Advanced welcome with stats
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([
        { 
          sender: "bot", 
          text: "👋 Welcome to TrendInsight AI Assistant\n\nI'm analyzing 12M+ posts daily to give you data-driven social media strategies.", 
          timestamp: new Date(),
          type: "welcome"
        }
      ]);
    }, 500);

    // Animate stats
    const statInterval = setInterval(() => {
      setStats({
        accuracy: 98.7 + (Math.random() - 0.5) * 0.3,
        predictions: 12456 + Math.floor(Math.random() * 10),
        activeUsers: 892 + Math.floor(Math.random() * 5)
      });
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(statInterval);
    };
  }, []);

  const styles = {
    page: {
      fontFamily: "'Segoe UI', -apple-system, sans-serif",
      background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      minHeight: "100vh",
      color: "#1e293b"
    },

header: {
  backgroundColor: "#ffffff",
  padding: "14px 40px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid #e5e7eb"
},

logo: {
  fontSize: "20px",
  fontWeight: "700",
  color: "#111827",
  fontFamily: "'Courier New', Consolas, monospace",
  letterSpacing: "1px",
  cursor: "pointer"
},


   headerStats: {
  display: "flex",
  gap: "24px",
  fontSize: "13px",
  fontFamily: "'SF Mono', monospace",
  alignItems: "center",
  justifyContent: "flex-end"
},


    statItem: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      color: "#6b7280"
    },

    container: {
      maxWidth: "900px",
      margin: "0 auto",
      padding: "40px 20px 20px"
    },

    chatCard: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
      height: "75vh",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
      border: "1px solid #e5e7eb",
      overflow: "hidden"
    },

    chatHeader: {
      padding: "28px 32px",
      background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      alignItems: "center",
      gap: "16px"
    },

    chatTitle: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#1e293b",
      margin: 0,
      flex: 1
    },

    statusIndicator: {
      width: "10px",
      height: "10px",
      backgroundColor: "#10b981",
      borderRadius: "50%",
      boxShadow: "0 0 0 2px #ffffff",
      animation: "pulse 2s infinite"
    },

    chatArea: {
      overflowY: "auto",
      padding: "32px",
      backgroundColor: "#fafbfc"
    },

    welcomeMessage: {
      background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
      border: "1px solid #bfdbfe",
      borderRadius: "16px",
      padding: "28px",
      textAlign: "center",
      marginBottom: "24px",
      boxShadow: "0 4px 20px rgba(79, 70, 229, 0.1)"
    },

    message: {
      marginBottom: "20px",
      display: "flex",
      opacity: 0,
      animation: "fadeInUp 0.4s forwards"
    },

    messageBot: {
      backgroundColor: "#f8fafc",
      color: "#374151",
      padding: "18px 24px",
      borderRadius: "20px 20px 20px 6px",
      border: "1px solid #e2e8f0",
      maxWidth: "80%",
      boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
      backdropFilter: "blur(10px)"
    },

    messageUser: {
      background: "linear-gradient(135deg, #4f46e5, #3730a3)",
      color: "#ffffff",
      padding: "18px 24px",
      borderRadius: "20px 20px 6px 20px",
      marginLeft: "auto",
      maxWidth: "80%",
      boxShadow: "0 6px 24px rgba(79, 70, 229, 0.3)"
    },

    messageContent: {
      lineHeight: "1.6",
      fontSize: "15px"
    },

    timestamp: {
      fontSize: "12px",
      opacity: 0.7,
      marginTop: "8px",
      fontFamily: "'SF Mono', monospace"
    },

    typingIndicator: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "18px 24px",
      backgroundColor: "#f8fafc",
      borderRadius: "20px 20px 20px 6px",
      maxWidth: "80%",
      border: "1px solid #e2e8f0"
    },

    inputArea: {
      padding: "28px 32px",
      backgroundColor: "#ffffff",
      borderTop: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    },

    suggestions: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap"
    },

    suggestion: {
      padding: "10px 20px",
      backgroundColor: "#f1f5f9",
      color: "#4f46e5",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
      border: "1px solid #e2e8f0",
      transition: "all 0.2s ease",
      fontFamily: "'SF Mono', monospace",
      whiteSpace: "nowrap"
    },

    inputContainer: {
      display: "flex",
      gap: "12px"
    },

    input: {
      flex: 1,
      padding: "14px 24px",
      border: "1px solid #d1d5db",
      borderRadius: "24px",
      fontSize: "15px",
      outline: "none",
      backgroundColor: "#ffffff",
      transition: "all 0.2s ease",
      fontFamily: "'SF Mono', monospace"
    },

    sendButton: {
      background: "linear-gradient(135deg, #4f46e5, #3730a3)",
      color: "#ffffff",
      border: "none",
      padding: "14px 28px",
      borderRadius: "24px",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      whiteSpace: "nowrap",
      boxShadow: "0 4px 16px rgba(79, 70, 229, 0.2)",
      transition: "all 0.2s ease",
      fontFamily: "'SF Mono', monospace"
    }
  };

  const getAdvancedReply = (text) => {
    const msg = text.toLowerCase();
    
    if (msg.includes("time") || msg.includes("post")) {
      return "⏰ *Optimal Posting Schedule*\n\n" +
        "• Instagram: 7-9 PM (Peak: +43% engagement)\n" +
        "• Twitter: 12-2 PM (Lunch scroll time)\n" +
        "• YouTube: 6-8 PM (Evening discovery)\n\n" +
        "💡 Test your audience timezone for +22% lift";
    }
    
    if (msg.includes("hashtag") || msg.includes("tag")) {
      return "🏷️ *Advanced Hashtag Strategy*\n\n" +
        "• 5-11 hashtags (optimal)\n" +
        "• 80/20 rule: 80% niche, 20% popular\n" +
        "• Current trends: #ReelsTrend #Viral2026\n" +
        "• IG max: 30 | Twitter max: 2\n\n" +
        "📈 Data shows: Right tags = 3.2x reach";
    }
    
    if (msg.includes("caption") || msg.includes("text")) {
      return "✍️ *Caption Optimization Formula*\n\n" +
        "1️⃣ HOOK (first 3 words)\n" +
        "2️⃣ VALUE (80% content)\n" +
        "3️⃣ CTA (question/call-to-action)\n\n" +
        "📊 Questions increase comments by 34%\n" +
        "✅ Example: 'This changed everything for me... you?'";
    }
    
    if (msg.includes("engagement")) {
      return "💖 *Engagement Growth System*\n\n" +
        "• Reply first 30 mins (+67% retention)\n" +
        "• Carousel posts (2.1x reach)\n" +
        "• Stories → Feed pipeline\n" +
        "• Consistent 3x/week posting\n\n" +
        "🎯 Expected lift: 47% higher engagement";
    }
    
    if (msg.includes("trend")) {
      return "🔥 *Live Trend Intelligence*\n\n" +
        "• Reels outperform carousels 3.1x\n" +
        "• Authenticity > perfection\n" +
        "• Micro-stories trending\n" +
        "• Expected reach boost: 2.3x\n\n" +
        "📊 Data updated January 2026";
    }

    return "🤖 *AI Analysis Complete*\n\n" +
      "I specialize in:\n" +
      "• Posting optimization\n" +
      "• Hashtag research\n" +
      "• Caption A/B testing\n" +
      "• Engagement strategies\n\n" +
      "What specific goal are you targeting?";
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() && !selectedSuggestion) return;
    
    const userText = input.trim() || selectedSuggestion;
    const userMsg = { sender: "user", text: userText, timestamp: new Date() };
    
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setSelectedSuggestion("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = { sender: "bot", text: getAdvancedReply(userText), timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    setSelectedSuggestion(suggestion);
  };

  return (
    <div style={styles.page}>
      {/* Enhanced Header */}
      <div style={styles.header}>
        <div
    style={{ display: "flex", alignItems: "center", gap: "8px" }}
    onClick={() => navigate("/dashboard")}
  >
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
        
        <div style={styles.headerStats}>
          <div style={styles.statItem}>
            <div style={{ width: "6px", height: "6px", background: "#10b981", borderRadius: "50%" }}></div>
            <span>{stats.accuracy.toFixed(1)}% Accuracy</span>
          </div>
          <div style={styles.statItem}>
            {stats.predictions.toLocaleString()} Predictions
          </div>
        </div>
      </div>

      <div style={styles.container}>
        <div style={styles.chatCard}>
          <div style={styles.chatHeader}>
            <div style={styles.chatTitle}>AI Strategy Assistant</div>
            <div style={styles.statusIndicator}></div>
          </div>

          <div style={styles.chatArea}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                style={styles.message}
                data-index={index}
              >
                <div style={
                  msg.sender === "bot" ? styles.messageBot : styles.messageUser
                }>
                  <div style={styles.messageContent}>{msg.text}</div>
                  <div style={styles.timestamp}>
                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={styles.typingIndicator}>
                <div style={{ display: "flex", gap: "4px" }}>
                  <div style={{ width: "8px", height: "8px", background: "#6b7280", borderRadius: "50%", animation: "bounce 1.4s infinite" }}></div>
                  <div style={{ width: "8px", height: "8px", background: "#6b7280", borderRadius: "50%", animation: "bounce 1.4s infinite 0.2s" }}></div>
                  <div style={{ width: "8px", height: "8px", background: "#6b7280", borderRadius: "50%", animation: "bounce 1.4s infinite 0.4s" }}></div>
                </div>
                <span>AI Assistant is typing...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div style={styles.inputArea}>
            <div style={styles.suggestions}>
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  style={styles.suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>

            <div style={styles.inputContainer}>
              <input
                style={styles.input}
                placeholder="Ask about posting strategies, hashtags, engagement..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              />
              <button style={styles.sendButton} onClick={handleSend}>
                Send →
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        input:focus {
          border-color: #4f46e5 !important;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1) !important;
          transform: translateY(-1px);
        }
        
        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(79, 70, 229, 0.3) !important;
        }
        
        .suggestion:hover {
          background-color: #e0e7ff !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.15);
        }
        
        [data-index] {
          animation-delay: calc(0.1s * var(--index));
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 transparent;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}

export default ChatBot;
