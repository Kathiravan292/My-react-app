import React from "react";

const Third = () => {
  return (
    <div
      style={{
        width: "100%",
        padding: "80px 20px",
        background: "linear-gradient(180deg, #0a0f2d, #0d122f, #11172f)",
        color: "white",
        textAlign: "center",
      }}
    >
      {/* TOP GRADIENT ICON — YOUR ICON KEPT SAME 🎖 */}
      <div
        style={{
          width: "70px",
          height: "70px",
          borderRadius: "18px",
          margin: "0 auto 25px auto",
          background: "linear-gradient(180deg, #ff005d, #6a65ff)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "35px",
          color: "white",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        }}
      >
        🎖
      </div>

      {/* HEADING */}
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "700",
          lineHeight: "1.3",
          marginBottom: "10px",
        }}
      >
        <span
          style={{
            background:
              "linear-gradient(90deg, #c937ff, #ff4170, #ff0048)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Red Hat Certified System
        </span>
        <br />
        Administrator <span style={{ color: "#ffffff" }}>(RHCSA®)</span>
      </h1>

      {/* SUBTITLE */}
      <p
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          fontSize: "18px",
          color: "#ccc",
          marginBottom: "60px",
        }}
      >
        An IT professional who can perform core system administration on Red Hat
        Enterprise Linux. Credential earned after passing RHCSA Exam (EX200).
      </p>

      {/* FEATURE CARDS — YOUR ✔ ICONS KEPT SAME */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {/* CARD 1 */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            padding: "5px 35px",
            borderRadius: "10px",
            backdropFilter: "blur(8px)",
            width: "280px",
            textAlign: "center",
            border: "1px solid rgba(255,255,255,0.08)",
            height:"130px"
          }}
        >
          <div style={{ fontSize: "30px", color: "#ff4567", marginBottom: "10px" }}>
            ✔
          </div>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "20px" }}>
            Performance-Based Exam
          </h3>
          
        </div>

        {/* CARD 2 */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            padding: "5px 35px",
            borderRadius: "10px",
            backdropFilter: "blur(8px)",
            width: "280px",
            textAlign: "center",
            border: "1px solid rgba(255,255,255,0.08)",
            height:"130px"
          }}
        >
          <div style={{ fontSize: "30px", color: "#4a6bff", marginBottom: "10px" }}>
            ✔
          </div>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "20px" }}>
            Industry Recognized
          </h3>
          
        </div>

        {/* CARD 3 */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            padding: "5px 35px",
            borderRadius: "10px",
            backdropFilter: "blur(8px)",
            width: "280px",
            textAlign: "center",
            border: "1px solid rgba(255,255,255,0.08)",
            height:"130px"
          }}
        >
          <div style={{ fontSize: "30px", color: "#21c57b", marginBottom: "10px" }}>
            ✔
          </div>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "20px" }}>
            Career Advancement
          </h3>
          
        </div>
      </div>
    </div>
  );
};

export default Third;
