import React, { useState } from "react";

const Detail = () => {
  const [activeTab, setActiveTab] = useState("skills");

  // ------------ ICONS FOR EACH TAB --------------
  const icons = {
    skills: "📘",
    audience: "👥",
    exams: "📄",
    training: "🎓",
  };

  // ------------ CARD STYLES --------------
  const cardContainer = {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    justifyContent: "center",
    marginTop: "20px",
  };

  const cardStyle = {
    background: "white",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    flex: "1 1 calc(33% - 30px)",
    minWidth: "260px",
  };

  // ---- ICON BACKGROUND COLOR BASED ON TAB ----
  const iconColorMap = {
    skills: "linear-gradient(180deg, #ff4b4b, #ff0000)", // red
    audience: "linear-gradient(180deg, #4a6bff, #001aff)", // blue
    exams: "linear-gradient(180deg, #2ecc71, #0f8a3b)", // green
    training: "linear-gradient(180deg, #c61bd1, #6b00b5)", // purple
  };

  const iconStyle = {
    width: "45px",
    height: "45px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontSize: "20px",
    marginBottom: "12px",
  };

  // ------------ CARD GENERATOR --------------
  const makeCard = (icon, title, desc) => (
    <div style={cardStyle}>
      <div style={{ ...iconStyle, background: iconColorMap[activeTab] }}>
        {icon}
      </div>
      <h3 style={{ margin: 0 }}>{title}</h3>
      <p style={{ marginTop: "8px", color: "#555" }}>{desc}</p>
    </div>
  );

  // ------------ TAB CONTENT --------------
  const tabContent = {
    skills: (
      <div style={cardContainer}>
        {makeCard("🔧", "Essential Tools", "Master Linux CLI, file systems, and user environment tools.")}
        {makeCard("💻", "Shell Scripting", "Automate tasks using bash scripts and logic.")}
        {makeCard("⚙️", "System Operations", "Processes, booting, services, logs & scheduling.")}
        {makeCard("🗄", "Storage Management", "LVM, partitions, mounting & troubleshooting.")}
        {makeCard("🔐", "Security", "SELinux, firewall, users & permissions.")}
        {makeCard("📦", "Containers", "Work with Linux containers for app isolation.")}
      </div>
    ),

    audience: (
      <div style={cardContainer}>
        {makeCard("🛠", "System Administrators", "Manage enterprise Linux infrastructures.")}
        {makeCard("🐧", "Linux Administrators", "Validate core Linux skills & operations.")}
        {makeCard("⚡", "DevOps Engineers", "CI/CD, pipelines & automation.")}
        {makeCard("☁️", "Cloud Engineers", "VMs, containers & cloud infra.")}
        {makeCard("🧰", "Tech Support", "Troubleshoot Linux systems confidently.")}
        {makeCard("💼", "IT Professionals", "Career growth in Linux administration.")}
      </div>
    ),

    exams: (
      <div style={cardContainer}>
        {makeCard("📝", "Exam Code", "RHCSA EX200 exam certification.")}
        {makeCard("⏱", "Duration", "3-hour hands-on performance-based test.")}
        {makeCard("🏆", "Passing Score", "210 out of 300 required to pass.")}
        {makeCard("📚", "Prerequisites", "No mandatory prerequisites. Linux basics recommended.")}
        {makeCard("📅", "Validity", "Valid for 3 years from passing date.")}
        {makeCard("🖥", "Remote Exams", "Attempt exam remotely via Red Hat portal.")}
      </div>
    ),

    training: (
      <div style={cardContainer}>
        {makeCard("🧪", "Hands-on Labs", "Real Linux labs with practical tasks.")}
        {makeCard("💻", "Virtual Classes", "Learn live from expert trainers.")}
        {makeCard("📝", "Practice Exams", "Mock exams to prepare with confidence.")}
        {makeCard("👨‍🏫", "Instructor-led", "Guidance from certified RHCSA experts.")}
        {makeCard("📖", "Self-paced Learning", "Study anytime with structured lessons.")}
        {makeCard("🎓", "RHEL Courses", "Complete Red Hat Enterprise Linux program.")}
      </div>
    ),
  };

  // ------------ TAB BUTTON STYLES --------------
  const tabColorMap = {
    skills: "linear-gradient(90deg, #ff4b4b, #c61bd1)",
    audience: "linear-gradient(90deg, #4a6bff, #001aff)",
    exams: "linear-gradient(90deg, #2ecc71, #0f8a3b)",
    training: "linear-gradient(90deg, #c61bd1, #6b00b5)",
  };

  const tabStyle = (tab) => ({
    padding: "12px 22px",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "600",
    border: activeTab === tab ? "none" : "1px solid #ddd",
    background: activeTab === tab ? tabColorMap[tab] : "#f1f1f1",
    color: activeTab === tab ? "white" : "#333",
    boxShadow: activeTab === tab ? "0 4px 14px rgba(0,0,0,0.18)" : "none",
    transition: "0.3s",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  });

  
  return (
    <div style={{ textAlign: "center", marginTop: "40px" , paddingBottom: "120px" }}>

      {/* HEADING */}
      <h1
        style={{
          fontSize: "88px",
          fontWeight: "400",
          color: "#1c2534",
          marginBottom: "10px",
        }}
      >
        Certification Details
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: "#6b7280",
          marginBottom: "35px",
        }}
      >
        Everything you need to know about RHCSA certification
      </p>

      {/* TAB BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <div style={tabStyle("skills")} onClick={() => setActiveTab("skills")}>
          📘 Skills
        </div>

        <div style={tabStyle("audience")} onClick={() => setActiveTab("audience")}>
          👥 Audience
        </div>

        <div style={tabStyle("exams")} onClick={() => setActiveTab("exams")}>
          📄 Exams
        </div>

        <div style={tabStyle("training")} onClick={() => setActiveTab("training")}>
          🎓 Training
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ width: "85%", margin: "0 auto" }}>
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default Detail;
