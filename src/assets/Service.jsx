import React from "react";

const Service = () => {
  const cardStyle = {
     background: "rgba(255, 255, 255, 0.05)",
    padding: "30px",
    borderRadius: "18px",
    width: "280px",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255,255,255,0.06)",
    transition: "0.3s",
  };

  const iconBox = (gradient) => ({
    width: "60px",
    height: "60px",
    borderRadius: "14px",
    background: gradient,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
    color: "white",
    marginBottom: "15px",
  });

  const services = [
    {
      icon: "📦",
      gradient: "linear-gradient(180deg, #ff0000, #b30000)",
      title: "Red Hat OpenShift",
      desc: "Build & deploy at scale",
    },
    {
      icon: "🖥️",
      gradient: "linear-gradient(180deg, #4a6bff, #001aff)",
      title: "Red Hat Enterprise Linux",
      desc: "Flexible, reliable platform",
    },
    {
      icon: "🧠",
      gradient: "linear-gradient(180deg, #2ecc71, #0f8a3b)",
      title: "Red Hat AI",
      desc: "Deliver AI value with your own data",
    },
    {
      icon: "🕹️",
      gradient: "linear-gradient(180deg, #ff4b4b, #c61bd1)",
      title: "Red Hat Ansible Automation Platform",
      desc: "Enterprise automation",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        padding: "80px 20px",
        background: "linear-gradient(180deg, #0a0f2d, #0d122f, #11172f)",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          fontWeight: 700,
          color: "white",
          marginBottom: "50px",
        }}
      >
        Explore Red Hat Services
      </h1>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
        }}
      >
        {services.map((s, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <div style={iconBox(s.gradient)}>{s.icon}</div>

            <h3 style={{ margin: "5px 0", color: "white" }}>{s.title}</h3>

            <p style={{ margin: 0, color: "#cfcfcf", fontSize: "14px" }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
