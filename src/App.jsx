/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiExternalLink, FiArrowRight, FiX, FiMoon, FiSun, FiMessageCircle, FiSend } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiMongodb, SiPostgresql, SiRedis, SiDocker, SiKubernetes, SiTailwindcss, SiJavascript, SiTypescript } from 'react-icons/si';

export default function App() {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ type: "bot", text: "Hi! I'm Hamid's AI assistant. Feel free to ask me anything about his experience, skills, or background!" }]);
  const [selectedCategory, setSelectedCategory] = useState("General");
  const [userInput, setUserInput] = useState("");

  useEffect(() => {
    fetch("./src/assets/skills.json")
      .then((res) => res.json())
      .then(setSkills);
    fetch("./src/assets/projects.json")
      .then((res) => res.json())
      .then(setProjects);
  }, []);

  const getSkillIcon = (skillName) => {
    const iconMap = {
      "React": <SiReact size={32} />,
      "Node.js": <SiNodedotjs size={32} />,
      "MongoDB": <SiMongodb size={32} />,
      "PostgreSQL": <SiPostgresql size={32} />,
      "Redis": <SiRedis size={32} />,
      "Docker": <SiDocker size={32} />,
      "Kubernetes": <SiKubernetes size={32} />,
      "Tailwind CSS": <SiTailwindcss size={32} />,
      "JavaScript": <SiJavascript size={32} />,
      "TypeScript": <SiTypescript size={32} />,
      "nodejs": <SiNodedotjs size={32} />,
      "react": <SiReact size={32} />,
      "mongodb": <SiMongodb size={32} />,
      "php": "🐘",
      "laravel": "🔴",
      "tailwind": <SiTailwindcss size={32} />,
      "redis": <SiRedis size={32} />,
      "socketio": "🔌",
      "n8n": "🔄",
      "express": "⚙️"
    };
    return iconMap[skillName] || "💻";
  };

  const chatbotQA = {
    General: [
      { q: "What makes Hamid stand out?", a: "Hamid is a full-stack developer with 5+ years of development journey since 2019 and 3+ years of professional experience. He specializes in building scalable web applications with expertise in modern technologies and enterprise-level systems." },
      { q: "What is Hamid passionate about?", a: "Hamid is passionate about turning ideas into reality through code and continuously learning new technologies to stay ahead in the dynamic tech field. He loves working on complex systems and real-time data synchronization." },
      { q: "How can I contact Hamid?", a: "You can reach out via email at hamidovicsaili@gmail.com, connect on GitHub at https://github.com/saili-it and LinkedIn at https://www.linkedin.com/in/hamid-saili-90454a204/, or use the contact form at the bottom of the page." }
    ],
    Technical: [
      { q: "What technologies does Hamid use?", a: "Hamid works with Node.js, Express, MongoDB, React, Laravel, PHP, Tailwind CSS, Redis, Socket.io, Docker, and many more. He's skilled in both frontend and backend technologies." },
      { q: "Tell me about his recent projects", a: "Recent projects include SMAB Tech ERP Module, Employee Management System, Website Management Platform, Blog Builder, Document Generator, and Africa Toner E-commerce Platform." },
      { q: "What is Hamid's tech stack?", a: "Frontend: React, Tailwind CSS, JavaScript. Backend: Node.js, Express, Laravel, PHP. Database: MongoDB, MySQL, PostgreSQL. Additional: Redis for caching, Socket.io for real-time features, Docker for containerization." }
    ],
    Professional: [
      { q: "How much professional experience does Hamid have?", a: "Hamid has 3+ years of professional experience in full-stack development, working on enterprise-level projects with complex requirements and large-scale systems." },
      { q: "What kind of projects has Hamid worked on?", a: "He's worked on ERP systems, HR management platforms, e-commerce solutions, website management systems, and document generation tools. All projects involve sophisticated backend systems and modern frontend interfaces." },
      { q: "Highlight Hamid's career journey", a: "Started development in 2019, gained 5+ years of learning and growth, and achieved 3+ years of professional experience building production-level applications for various clients and organizations." }
    ],
    Education: [
      { q: "What is Hamid's development background?", a: "Hamid has been developing since 2019, accumulating over 5 years of experience in various technologies and frameworks. His journey includes both self-learning and professional development work." },
      { q: "Is Hamid constantly learning?", a: "Yes! Hamid is committed to continuous learning and stays updated with the latest technologies and best practices in the ever-evolving tech industry." },
      { q: "What areas is Hamid focused on?", a: "Hamid focuses on full-stack development, enterprise systems design, real-time applications, and scalable architecture. He's always exploring new tools and methodologies." }
    ]
  };

  const handleChatMessage = (message) => {
    if (!message.trim()) return;
    
    setChatMessages([...chatMessages, { type: "user", text: message }]);
    setUserInput("");
    
    // Find and display answer
    const allQA = chatbotQA[selectedCategory] || [];
    const match = allQA.find(qa => qa.q.toLowerCase() === message.toLowerCase());
    
    setTimeout(() => {
      const response = match ? match.a : "I'm not sure about that. Try asking another question or selecting a different category!";
      setChatMessages(prev => [...prev, { type: "bot", text: response }]);
    }, 500);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: isDarkMode 
        ? "linear-gradient(135deg, #0f172a 0%, #2d1b69 50%, #0f172a 100%)"
        : "linear-gradient(135deg, #f8f9fa 0%, #e8e9ff 50%, #f8f9fa 100%)",
      color: isDarkMode ? "white" : "#1a1a1a",
      fontFamily: "system-ui, -apple-system, sans-serif",
      transition: "background 0.3s ease-in-out"
    },
    navbar: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: isDarkMode 
        ? "rgba(15, 23, 42, 0.8)"
        : "rgba(248, 249, 250, 0.8)",
      backdropFilter: "blur(10px)",
      borderBottom: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
      padding: "1rem 0"
    },
    navContent: {
      maxWidth: "80rem",
      margin: "0 auto",
      padding: "0 1.5rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },
    navLinks: {
      display: "flex",
      gap: "1.5rem"
    },
    navLink: {
      color: isDarkMode ? "white" : "#1a1a1a",
      textDecoration: "none",
      cursor: "pointer",
      transition: "color 0.3s"
    },
    section: {
      padding: "5rem 1.5rem",
      maxWidth: "80rem",
      margin: "0 auto"
    },
    sectionTitle: {
      fontSize: "3rem",
      fontWeight: "bold",
      marginBottom: "3rem",
      textAlign: "center",
      background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    },
    card: {
      background: isDarkMode 
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(255, 255, 255, 0.7)",
      backdropFilter: "blur(10px)",
      border: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
      borderRadius: "1rem",
      padding: "1.5rem",
      boxShadow: isDarkMode
        ? "0 8px 32px rgba(139, 92, 246, 0.2)"
        : "0 8px 32px rgba(139, 92, 246, 0.15)",
      transition: "all 0.3s"
    },
    heroSection: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: "5rem"
    },
    heroText: {
      textAlign: "center",
      maxWidth: "56rem"
    },
    heroTitle: {
      fontSize: "3.5rem",
      fontWeight: "bold",
      marginBottom: "1.5rem",
      background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    },
    heroParagraph: {
      fontSize: "1.25rem",
      color: isDarkMode ? "#d1d5db" : "#4a5568",
      marginBottom: "2rem",
      lineHeight: "1.6"
    },
    buttonGroup: {
      display: "flex",
      gap: "1rem",
      justifyContent: "center",
      flexWrap: "wrap"
    },
    button: {
      padding: "0.75rem 2rem",
      borderRadius: "0.5rem",
      fontWeight: "600",
      border: "none",
      cursor: "pointer",
      transition: "all 0.3s",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem"
    },
    buttonPrimary: {
      background: "linear-gradient(to right, #3b82f6, #a855f7)",
      color: "white",
      boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
    },
    buttonSecondary: {
      background: "transparent",
      border: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.2)"
        : "1px solid rgba(0, 0, 0, 0.2)",
      color: isDarkMode ? "white" : "#1a1a1a"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "1.5rem"
    },
    grid3: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "1.5rem"
    },
    skillCard: {
      textAlign: "center",
      padding: "1.5rem",
      background: isDarkMode 
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(255, 255, 255, 0.7)",
      backdropFilter: "blur(10px)",
      border: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
      borderRadius: "1rem",
      transition: "all 0.3s",
      cursor: "pointer"
    },
    skillEmoji: {
      fontSize: "3rem",
      marginBottom: "0.75rem"
    },
    projectCard: {
      background: isDarkMode 
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(255, 255, 255, 0.7)",
      backdropFilter: "blur(10px)",
      border: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
      borderRadius: "1.25rem",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      transition: "all 0.3s"
    },
    projectImage: {
      height: "200px",
      background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "3rem",
      opacity: 0.3
    },
    projectContent: {
      padding: "1.5rem",
      flex: 1,
      display: "flex",
      flexDirection: "column"
    },
    projectTitle: {
      fontSize: "1.25rem",
      fontWeight: "bold",
      marginBottom: "0.5rem",
      color: isDarkMode ? "white" : "#1a1a1a"
    },
    projectDesc: {
      color: isDarkMode ? "#9ca3af" : "#6b7280",
      fontSize: "0.875rem",
      marginBottom: "1rem",
      flex: 1
    },
    tagContainer: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "1rem",
      flexWrap: "wrap"
    },
    tag: {
      background: isDarkMode 
        ? "rgba(59, 130, 246, 0.2)"
        : "rgba(59, 130, 246, 0.1)",
      color: "#60a5fa",
      padding: "0.25rem 0.75rem",
      borderRadius: "0.25rem",
      fontSize: "0.75rem"
    },
    projectLinks: {
      display: "flex",
      gap: "1rem",
      paddingTop: "1rem",
      borderTop: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)"
    },
    projectLink: {
      color: "#60a5fa",
      textDecoration: "none",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      transition: "color 0.3s"
    },
    aboutGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "3rem",
      alignItems: "center"
    },
    statCard: {
      background: isDarkMode 
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(255, 255, 255, 0.7)",
      backdropFilter: "blur(10px)",
      border: isDarkMode 
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
      padding: "1rem",
      borderRadius: "0.75rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem"
    },
    statValue: {
      fontSize: "1.875rem",
      fontWeight: "bold",
      background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0, 0, 0, 0.7)",
      backdropFilter: "blur(5px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      animation: "fadeIn 0.3s ease-in-out"
    },
    modal: {
      background: isDarkMode
        ? "linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)"
        : "linear-gradient(135deg, #ffffff 0%, #f3f4ff 100%)",
      borderRadius: "1.5rem",
      padding: "2rem",
      maxWidth: "600px",
      width: "90%",
      maxHeight: "90vh",
      overflowY: "auto",
      border: isDarkMode
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
      boxShadow: isDarkMode
        ? "0 25px 50px rgba(139, 92, 246, 0.3)"
        : "0 25px 50px rgba(139, 92, 246, 0.15)"
    },
    modalHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "start",
      marginBottom: "1.5rem"
    },
    modalTitle: {
      fontSize: "1.875rem",
      fontWeight: "bold",
      background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent"
    },
    closeButton: {
      background: "transparent",
      border: "none",
      color: "white",
      fontSize: "1.5rem",
      cursor: "pointer",
      padding: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s"
    },
    modalSection: {
      marginBottom: "1.5rem"
    },
    modalLabel: {
      fontSize: "0.875rem",
      color: isDarkMode ? "#9ca3af" : "#6b7280",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      marginBottom: "0.5rem",
      fontWeight: "600"
    },
    modalText: {
      color: isDarkMode ? "#d1d5db" : "#1a1a1a",
      lineHeight: "1.6",
      marginBottom: "1rem"
    },
    techStack: {
      display: "flex",
      gap: "0.75rem",
      flexWrap: "wrap",
      marginTop: "0.75rem"
    },
    techBadge: {
      background: isDarkMode
        ? "rgba(59, 130, 246, 0.2)"
        : "rgba(59, 130, 246, 0.1)",
      border: isDarkMode
        ? "1px solid rgba(59, 130, 246, 0.4)"
        : "1px solid rgba(59, 130, 246, 0.3)",
      color: "#60a5fa",
      padding: "0.5rem 1rem",
      borderRadius: "0.5rem",
      fontSize: "0.875rem",
      fontWeight: "500"
    },
    modalLinks: {
      display: "flex",
      gap: "1rem",
      marginTop: "1.5rem"
    },
    modalLink: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      padding: "0.75rem 1.5rem",
      background: "linear-gradient(to right, #3b82f6, #a855f7)",
      color: "white",
      textDecoration: "none",
      borderRadius: "0.5rem",
      fontWeight: "600",
      transition: "all 0.3s",
      border: "none",
      cursor: "pointer",
      flex: 1,
      justifyContent: "center"
    },
    chatButton: {
      position: "fixed",
      bottom: "2rem",
      right: "2rem",
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
      border: "none",
      color: "white",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.5rem",
      boxShadow: "0 8px 24px rgba(139, 92, 246, 0.5)",
      transition: "all 0.3s ease",
      zIndex: 100,
      "@media (max-width: 640px)": {
        width: "50px",
        height: "50px",
        bottom: "1.5rem",
        right: "1.5rem"
      }
    },
    chatContainer: {
      position: "fixed",
      bottom: "80px",
      right: "2rem",
      width: "360px",
      height: "500px",
      background: isDarkMode 
        ? "linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)"
        : "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
      border: isDarkMode
        ? "1px solid rgba(139, 92, 246, 0.3)"
        : "1px solid rgba(59, 130, 246, 0.2)",
      borderRadius: "1.25rem",
      boxShadow: "0 20px 60px rgba(139, 92, 246, 0.4)",
      display: "flex",
      flexDirection: "column",
      zIndex: 100,
      overflow: "hidden",
      "@media (max-width: 768px)": {
        width: "calc(100vw - 2rem)",
        height: "450px",
        right: "1rem",
        bottom: "70px"
      },
      "@media (max-width: 480px)": {
        width: "calc(100vw - 1.5rem)",
        height: "calc(100vh - 150px)",
        right: "0.75rem",
        bottom: "65px",
        borderRadius: "1rem"
      }
    },
    chatHeader: {
      padding: "1.25rem",
      borderBottom: isDarkMode
        ? "1px solid rgba(139, 92, 246, 0.2)"
        : "1px solid rgba(59, 130, 246, 0.1)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: isDarkMode
        ? "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)"
        : "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)"
    },
    chatTitle: {
      fontSize: "1.125rem",
      fontWeight: "700",
      background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      margin: "0"
    },
    chatBody: {
      flex: 1,
      overflowY: "auto",
      padding: "1.25rem",
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      scrollBehavior: "smooth"
    },
    chatMessage: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "0.5rem",
      animation: "slideIn 0.3s ease-in-out"
    },
    botMessage: {
      alignSelf: "flex-start",
      maxWidth: "80%"
    },
    userMessage: {
      alignSelf: "flex-end",
      maxWidth: "80%"
    },
    messageBubble: {
      padding: "0.875rem 1.125rem",
      borderRadius: "1rem",
      fontSize: "0.9375rem",
      lineHeight: "1.5",
      wordWrap: "break-word"
    },
    botBubble: {
      background: isDarkMode 
        ? "rgba(59, 130, 246, 0.15)"
        : "rgba(59, 130, 246, 0.12)",
      color: isDarkMode ? "#e5e7eb" : "#1f2937",
      border: "none",
      boxShadow: isDarkMode
        ? "0 2px 8px rgba(0, 0, 0, 0.3)"
        : "0 2px 4px rgba(0, 0, 0, 0.08)"
    },
    userBubble: {
      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
      color: "white",
      boxShadow: "0 4px 12px rgba(139, 92, 246, 0.3)"
    },
    categoryTabs: {
      display: "flex",
      gap: "0.5rem",
      padding: "0.875rem",
      borderBottom: isDarkMode
        ? "1px solid rgba(139, 92, 246, 0.2)"
        : "1px solid rgba(59, 130, 246, 0.1)",
      overflowX: "auto",
      flexWrap: "wrap",
      justifyContent: "center"
    },
    categoryTab: {
      padding: "0.625rem 1rem",
      borderRadius: "0.5rem",
      border: "none",
      cursor: "pointer",
      fontSize: "0.8125rem",
      fontWeight: "700",
      transition: "all 0.3s ease",
      whiteSpace: "nowrap"
    },
    quickQuestions: {
      display: "flex",
      flexDirection: "column",
      gap: "0.625rem",
      padding: "0.875rem",
      borderBottom: isDarkMode
        ? "1px solid rgba(139, 92, 246, 0.2)"
        : "1px solid rgba(59, 130, 246, 0.1)",
      maxHeight: "120px",
      overflowY: "auto"
    },
    questionButton: {
      padding: "0.625rem 0.875rem",
      background: isDarkMode
        ? "rgba(59, 130, 246, 0.2)"
        : "rgba(59, 130, 246, 0.08)",
      border: isDarkMode
        ? "1px solid rgba(59, 130, 246, 0.3)"
        : "1px solid rgba(59, 130, 246, 0.2)",
      color: isDarkMode ? "#60a5fa" : "#2563eb",
      borderRadius: "0.625rem",
      cursor: "pointer",
      fontSize: "0.8125rem",
      fontWeight: "500",
      transition: "all 0.3s ease",
      textAlign: "left"
    },
    chatInputArea: {
      padding: "1rem",
      borderTop: isDarkMode
        ? "1px solid rgba(139, 92, 246, 0.2)"
        : "1px solid rgba(59, 130, 246, 0.1)",
      display: "flex",
      gap: "0.75rem",
      background: isDarkMode
        ? "rgba(0, 0, 0, 0.2)"
        : "rgba(59, 130, 246, 0.02)"
    },
    chatInput: {
      flex: 1,
      padding: "0.75rem 1rem",
      background: isDarkMode
        ? "rgba(255, 255, 255, 0.08)"
        : "rgba(255, 255, 255, 0.8)",
      border: isDarkMode
        ? "1px solid rgba(139, 92, 246, 0.3)"
        : "1px solid rgba(59, 130, 246, 0.3)",
      borderRadius: "0.625rem",
      color: isDarkMode ? "white" : "#1a1a1a",
      fontSize: "0.9375rem",
      outline: "none",
      transition: "all 0.3s ease",
      "::placeholder": {
        color: isDarkMode ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.4)"
      }
    },
    sendButton: {
      padding: "0.75rem 1.25rem",
      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
      border: "none",
      borderRadius: "0.625rem",
      color: "white",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease",
      fontWeight: "600"
    }
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Hamid Saili
          </h1>
          <div style={styles.navLinks}>
            <a href="#about" style={styles.navLink}>About</a>
            <a href="#skills" style={styles.navLink}>Skills</a>
            <a href="#projects" style={styles.navLink}>Projects</a>
            <a href="#contact" style={styles.navLink}>Contact</a>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                background: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
                border: "none",
                borderRadius: "0.5rem",
                padding: "0.5rem 0.75rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isDarkMode ? "white" : "#1a1a1a",
                transition: "all 0.3s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = isDarkMode ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"}
            >
              {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroText}>
          <div style={{ marginBottom: "2rem" }}>
            <div style={{ width: "128px", height: "128px", margin: "0 auto 2rem", position: "relative", borderRadius: "50%", background: "linear-gradient(to right, #3b82f6, #a855f7)", padding: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: "100%", height: "100%", background: "#0f172a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem" }}>
                💻
              </div>
            </div>
          </div>
          <h1 style={styles.heroTitle}>Full Stack Developer</h1>
          <p style={styles.heroParagraph}>
            Building modern web applications with cutting-edge technologies. Specializing in Node.js, React, and MongoDB.
          </p>
          <div style={styles.buttonGroup}>
            <a href="#projects" style={{ ...styles.button, ...styles.buttonPrimary }}>
              View My Work <FiArrowRight />
            </a>
            <a href="#contact" style={{ ...styles.button, ...styles.buttonSecondary }}>
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={styles.section}>
        <h2 style={styles.sectionTitle}>About Me</h2>
        <div style={styles.aboutGrid}>
          <div style={styles.card}>
            <p style={{ color: isDarkMode ? "#d1d5db" : "#1a1a1a", lineHeight: "1.6", marginBottom: "1rem" }}>
              I'm a passionate full-stack developer with expertise in building scalable web applications. With 3+ years of professional experience and 5+ years of development journey since 2019, I've worked on enterprise-level projects involving complex systems and real-time data synchronization.
            </p>
            <p style={{ color: isDarkMode ? "#d1d5db" : "#1a1a1a", lineHeight: "1.6" }}>
              {`I love turning ideas into reality through code, and I'm constantly learning new technologies to stay ahead in this dynamic field.`}
            </p>
          </div>
          <div>
            {[
              { label: "Projects Completed", value: "15+" },
              { label: "Years Experience", value: "3+" },
              { label: "Dev Journey", value: "2019" },
              { label: "Clients Satisfied", value: "10+" },
            ].map((stat, i) => (
              <div key={i} style={styles.statCard}>
                <span style={{ color: isDarkMode ? "#d1d5db" : "#1a1a1a" }}>{stat.label}</span>
                <span style={styles.statValue}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={styles.section}>
        <h2 style={styles.sectionTitle}>Skills & Technologies</h2>
        <div style={styles.grid}>
          {skills.map((skill) => (
            <div key={skill.name} style={styles.skillCard} onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-8px)"} onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem", color: "#60a5fa" }}>{getSkillIcon(skill.name)}</div>
              <h3 style={{ fontWeight: "600", fontSize: "1.125rem", marginBottom: "0.25rem", color: isDarkMode ? "white" : "#1a1a1a" }}>{skill.name}</h3>
              <p style={{ color: isDarkMode ? "#9ca3af" : "#6b7280", fontSize: "0.875rem" }}>{skill.level}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Projects</h2>
        <div style={styles.grid3}>
          {projects.map((project) => (
            <div 
              key={project.id} 
              style={{ ...styles.projectCard, cursor: "pointer" }}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-8px)"} 
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={styles.projectImage}>📱</div>
              <div style={styles.projectContent}>
                <span style={{ ...styles.tag, display: "inline-block", width: "fit-content" }}>
                  {project.category}
                </span>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <p style={styles.projectDesc}>{project.description.substring(0, 100)}...</p>
                <div style={styles.tagContainer}>
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} style={{ ...styles.tag, background: "rgba(255, 255, 255, 0.05)", color: "#d1d5db" }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={styles.projectLinks}>
                  {project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" style={styles.projectLink}>
                      <FiExternalLink size={16} /> Live
                    </a>
                  )}
                  {project.links.github && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" style={styles.projectLink}>
                      <FiGithub size={16} /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={styles.section}>
        <h2 style={styles.sectionTitle}>Let's Connect</h2>
        <div style={{ ...styles.card, textAlign: "center", padding: "3rem" }}>
          <p style={{ fontSize: "1.25rem", color: isDarkMode ? "#d1d5db" : "#1a1a1a", marginBottom: "2rem" }}>
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div style={styles.buttonGroup}>
            <a href="mailto:hamidovicsaili@gmail.com" style={{ ...styles.button, ...styles.buttonPrimary }}>
              <FiMail /> Send Email
            </a>
            <a href="https://github.com/saili-it" target="_blank" rel="noopener noreferrer" style={{ ...styles.button, ...styles.buttonSecondary }}>
              <FiGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/hamid-saili-90454a204/" target="_blank" rel="noopener noreferrer" style={{ ...styles.button, ...styles.buttonSecondary }}>
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "2rem 1.5rem", borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(0, 0, 0, 0.1)", textAlign: "center", color: isDarkMode ? "#9ca3af" : "#6b7280" }}>
        <p>&copy; 2024 Hamid Saili. All rights reserved.</p>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>{selectedProject.title}</h2>
              <button 
                style={styles.closeButton}
                onClick={() => setSelectedProject(null)}
                onMouseEnter={(e) => e.currentTarget.style.color = "#60a5fa"}
                onMouseLeave={(e) => e.currentTarget.style.color = "white"}
              >
                <FiX size={24} />
              </button>
            </div>

            <div style={styles.modalSection}>
              <p style={styles.modalLabel}>Category</p>
              <p style={styles.modalText}>{selectedProject.category}</p>
            </div>

            <div style={styles.modalSection}>
              <p style={styles.modalLabel}>Description</p>
              <p style={styles.modalText}>{selectedProject.description}</p>
            </div>

            <div style={styles.modalSection}>
              <p style={styles.modalLabel}>Technologies Used</p>
              <div style={styles.techStack}>
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} style={styles.techBadge}>{tech}</span>
                ))}
              </div>
            </div>

            {selectedProject.features && selectedProject.features.length > 0 && (
              <div style={styles.modalSection}>
                <p style={styles.modalLabel}>Key Features</p>
                <ul style={{ color: isDarkMode ? "#d1d5db" : "#1a1a1a", lineHeight: "1.8", paddingLeft: "1.5rem" }}>
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} style={{ marginBottom: "0.5rem" }}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={styles.modalLinks}>
              {selectedProject.links.live && (
                <a 
                  href={selectedProject.links.live} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={styles.modalLink}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 0 20px rgba(139, 92, 246, 0.5)"}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}
                >
                  <FiExternalLink /> Live Demo
                </a>
              )}
              {selectedProject.links.github && (
                <a 
                  href={selectedProject.links.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ ...styles.modalLink, background: "transparent", border: "1px solid rgba(96, 165, 250, 0.5)", color: "#60a5fa" }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(96, 165, 250, 0.1)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <FiGithub /> View Code
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Chat Bot */}
      <button
        style={styles.chatButton}
        onClick={() => setChatOpen(!chatOpen)}
        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        title="Chat with Hamid's AI Assistant"
      >
        <FiMessageCircle size={24} />
      </button>

      {chatOpen && (
        <div style={styles.chatContainer}>
          <div style={styles.chatHeader}>
            <div>
              <p style={styles.chatTitle}>Chat with AI Assistant</p>
              <p style={{ fontSize: "0.75rem", color: isDarkMode ? "#9ca3af" : "#6b7280", marginTop: "0.25rem" }}>Ask about Hamid's experience, skills, or background</p>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              style={{ background: "transparent", border: "none", color: isDarkMode ? "white" : "#1a1a1a", cursor: "pointer", fontSize: "1.25rem" }}
            >
              <FiX />
            </button>
          </div>

          <div style={styles.categoryTabs}>
            {["General", "Technical", "Professional", "Education"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  ...styles.categoryTab,
                  background: selectedCategory === cat 
                    ? "linear-gradient(to right, #3b82f6, #a855f7)"
                    : isDarkMode 
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.05)",
                  color: selectedCategory === cat ? "white" : isDarkMode ? "#d1d5db" : "#1a1a1a"
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={styles.chatBody}>
            {chatMessages.map((msg, idx) => (
              <div key={idx} style={{ ...styles.chatMessage, ...(msg.type === "user" ? styles.userMessage : styles.botMessage) }}>
                <div style={{ ...styles.messageBubble, ...(msg.type === "user" ? styles.userBubble : styles.botBubble) }}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.quickQuestions}>
            {chatbotQA[selectedCategory].map((qa, idx) => (
              <button
                key={idx}
                onClick={() => handleChatMessage(qa.q)}
                style={styles.questionButton}
                onMouseEnter={(e) => e.currentTarget.style.background = isDarkMode ? "rgba(59, 130, 246, 0.3)" : "rgba(59, 130, 246, 0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.background = isDarkMode ? "rgba(59, 130, 246, 0.2)" : "rgba(59, 130, 246, 0.1)"}
              >
                {qa.q}
              </button>
            ))}
          </div>


        </div>
      )}
    </div>
  );
}
