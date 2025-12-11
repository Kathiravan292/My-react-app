import React from "react";
import { FaShieldAlt, FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";

const FinalSection = () => {
  return (
    <div
      style={{
        background: "black",
        color: "white",
        padding: "60px 0 30px 0",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      {/* HERO */}
      <div
        style={{
          textAlign: "center",
          paddingBottom: "40px",
          paddingInline: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-block",
            padding: "10px 32px",
            borderRadius: "40px",
            border: "1px solid rgba(120,120,255,0.3)",
            background: "rgba(20,20,40,0.3)",
            backdropFilter: "blur(6px)",
            fontSize: "18px",
            fontWeight: "600",
            maxWidth: "100%",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(90deg, #4e2a9b 0%, #c621d9 50%, #ed1c31 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Ready to Get Started?
          </span>
        </div>

        {/* Headings */}
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 60px)",
            fontWeight: "700",
            marginTop: "25px",
            paddingInline: "10px",
          }}
        >
          Secure Your Cloud Infrastructure
        </h1>

        <h1
          style={{
            fontSize: "clamp(38px, 6vw, 70px)",
            fontWeight: "800",
            background:
              "linear-gradient(90deg, rgba(78,42,155,1), rgba(198,33,217,1), rgba(237,28,49,1))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginTop: "-10px",
            paddingInline: "10px",
          }}
        >
          Today
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#cccccc",
            marginTop: "20px",
            paddingInline: "15px",
            maxWidth: "650px",
            margin: "20px auto 0",
          }}
        >
          Join industry leaders in building secure, AI-powered cloud
          infrastructure
        </p>

        {/* Buttons */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <button
            style={{
              background: "linear-gradient(90deg, #5a54ff, #295bff)",
              padding: "16px 32px",
              borderRadius: "12px",
              border: "none",
              fontSize: "18px",
              color: "white",
              cursor: "pointer",
              fontWeight: "600",
              transition: "transform 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.08)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Start Free Trial →
          </button>

          <button
            style={{
              background: "#151515",
              border: "1px solid #3b3b3b",
              padding: "16px 32px",
              borderRadius: "12px",
              fontSize: "18px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Contact Sales
          </button>
        </div>
      </div>

      <hr style={{ borderColor: "#222", margin: "0 0 20px 0" }} />

      {/* FOOTER */}
      <div
        style={{
          padding: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
          overflow: "hidden",
        }}
      ><hr />
        {/* Grid */}
        <div
          style={{
            display: "grid",
            gap: "40px",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          }} 
        >
          {/* Logo */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "#4a60ff",
                  borderRadius: "12px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "26px",
                }}
              >
                <FaShieldAlt />
              </div>
              <h2 style={{ margin: 0 }}>HawkStack</h2>
            </div>

            <p
              style={{
                marginTop: "20px",
                color: "#bbbbbb",
                lineHeight: 1.5,
                maxWidth: "280px",
              }}
            >
              Enterprise AI & Cloud Security Solutions for modern businesses
            </p>
          </div>

          {/* Columns */}
          {[
            { title: "Product", items: ["Features", "Pricing", "Documentation", "API Reference"] },
            { title: "Company", items: ["About Us", "Careers", "Blog", "Contact"] },
            { title: "Legal", items: ["Privacy Policy", "Terms of Service", "Security", "Compliance"] },
          ].map((col, i) => (
            <div key={i} style={{ fontSize: "14px", lineHeight: "22px" }}>
              <h5 style={{ fontSize: "16px", marginBottom: "10px" }}>{col.title}</h5>
              {col.items.map((item, j) => (
                <p key={j}>{item}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Line */}
        <hr style={{ borderColor: "#333", marginTop: "30px" }} />

        {/* Social Row */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <p style={{ color: "#888" }}>
            © 2024 HawkStack × RedHat. All rights reserved.
          </p>

          <div style={{ display: "flex", gap: "20px", fontSize: "22px" }}>
            <FaLinkedin style={{ cursor: "pointer" }} />
            <FaTwitter style={{ cursor: "pointer" }} />
            <FaGithub style={{ cursor: "pointer" }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalSection;
