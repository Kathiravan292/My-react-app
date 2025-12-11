import React from "react";

const IndustrySection = ({ data }) => {
  return (
    <div style={{ marginTop: "80px", textAlign: "center" ,paddingBottom:"50px"}}>

      {/* Industry Solutions Badge */}
      <div
        style={{
          display: "inline-block",
          padding: "10px 28px",
          borderRadius: "50px",
          background: "linear-gradient(90deg, #ffd7d7, #e8e4ff)",
          color: "#555",
          fontWeight: "600",
          fontSize: "16px",
          marginBottom: "20px",
        }}
      >
        Industry Solutions
      </div>

      {/* Heading */}
      <h2
        style={{
          fontSize: "58px",
          marginBottom: "10px",
          fontWeight: "400",
        }}
      >
        Powering Industries
      </h2>

      {/* Subtext */}
      <p style={{ fontSize: "18px", color: "#555" }}>
        Delivering Red Hat consulting excellence across diverse sectors
      </p>

      {/* Card Container */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          marginTop: "40px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {data?.map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "18px",
              width: "260px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                background: item.color,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontSize: "28px",
                margin: "0 auto 20px",
              }}
            >
              {item.icon}
            </div>

            {/* Title + Text */}
            <h5>{item.title}</h5>
            <p style={{ color: "#666", marginTop: "10px" }}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA BUTTON */}
      <div style={{ marginTop: "60px" }}>
        <button
          style={{
            background: "linear-gradient(90deg, #d91e36, #6a11cb)",
            border: "none",
            padding: "18px 45px",
            fontSize: "18px",
            color: "white",
            borderRadius: "10px",
            cursor: "pointer",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            transition: "0.4s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "linear-gradient(90deg, #6a11cb, #2575fc)";
            e.target.style.transform = "translateY(-3px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "linear-gradient(90deg, #d91e36, #6a11cb)";
            e.target.style.transform = "translateY(0px)";
          }}
        >
          Discuss Your Industry Needs
        </button>
      </div>

    </div>
  );
};

export default IndustrySection;
