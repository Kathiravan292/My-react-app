import React from "react";


const Header = () => {


    return (

        <div
            style={{
                width: "100%",
                padding: "clamp(40px, 8vw, 80px) 0",
                background: "linear-gradient(90deg, #060b14, #0d111c)",
                color: "white",
                width: "100%",
                padding: "40px 0",   // ⬅ reduced top padding
                background: "linear-gradient(90deg, #060b14, #0d111c)",
                color: "white",
                marginTop: "-20px",   // ⬅ pulls header closer to navbar
            }}
        >
            <div
                className="container"
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* LEFT SIDE */}
                <div style={{ width: "100%", maxWidth: "600px", marginBottom: "40px" }}>
                    {/* BADGE */}
                    <div
                        style={{
                            border: "1px solid #4d6bff",
                            padding: "6px 16px",
                            borderRadius: "20px",
                            color: "#4d6bff",
                            fontSize: "14px",
                            display: "inline-block",
                            marginBottom: "20px",
                        }}
                    >
                        Red Hat Certified Training
                    </div>

                    {/* TITLE */}
                    <h1
                        style={{
                            fontSize: "clamp(26px, 6vw, 48px)",
                            fontWeight: "700",
                            lineHeight: "1.2",
                        }}
                    >
                        <span
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(42,85,155,1) 0%, rgba(188,87,199,1) 50%, rgba(237,83,132,1) 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                display: "inline-block",
                            }}
                        >
                            RHCSA Certification &
                        </span>
                        <br />
                        Enterprise Cloud Solutions
                    </h1>

                    {/* DESCRIPTION */}
                    <p
                        style={{
                            color: "#c7c7c7",
                            marginTop: "20px",
                            marginBottom: "30px",
                            fontSize: "clamp(14px, 2vw, 18px)",
                        }}
                    >
                        Master Red Hat Enterprise Linux and accelerate your career with
                        industry-recognized certifications and hands-on cloud training.
                    </p>

                    {/* BUTTONS */}
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "15px",
                        }}
                    >
                        <button
                            className="enroll-btn"
                            style={{
                                background: "linear-gradient(90deg, #3f7bff, #6bb5ff)",
                                padding: "12px 28px",
                                borderRadius: "25px",
                                border: "none",
                                color: "white",
                                fontSize: "16px",
                                transition: "transform 0.3s ease",
                            }}
                            onMouseEnter={(e) => (e.target.style.transform = "scale(1.07)")}
                            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}>
                            Enroll for RHCSA / Training
                        </button>

                        <button
                            className="view-btn"
                            style={{
                                background: "#1a1a1a",
                                padding: "12px 28px",
                                borderRadius: "25px",
                                border: "1px solid #444",
                                color: "white",
                                fontSize: "16px",
                                transition: "border-color 0.25s ease",
                            }}
                            onMouseEnter={(e) => (e.target.style.borderColor = "#ff2d2d")}
                            onMouseLeave={(e) => (e.target.style.borderColor = "#444")}>
                            View Courses
                        </button>

                    </div>


                    {/* STATS */}
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            marginTop: "40px",
                            gap: "30px",
                        }}
                    >
                        <div>
                            <h3 style={{ color: "#6bb5ff", fontWeight: "700" }}>99.9%</h3>
                            <p style={{ color: "#aaa" }}>Uptime SLA</p>
                        </div>

                        <div>
                            <h3 style={{ color: "#ff2d75", fontWeight: "700" }}>500K+</h3>
                            <p style={{ color: "#aaa" }}>Threats Blocked</p>
                        </div>

                        <div>
                            <h3 style={{ color: "#00ff77", fontWeight: "700" }}>24/7</h3>
                            <p style={{ color: "#aaa" }}>Monitoring</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE IMAGES */}
                <div
                    style={{
                        width: "100%",
                        maxWidth: "600px",
                        margin: "0 auto",
                        position: "relative",
                    }}
                >

                    {/* CLOUD ICON — floating left-right */}
                    <img
                        src="/image/3e7fbd701fd4580d7a1a2357b065e4b7c46b99fe.png"
                        style={{
                            position: "absolute",
                            top: "9px",                 // stays at your chosen position
                            left: "-2%",               // aligned with cube corner
                            width: "clamp(260px, 34vw, 380px)",   // ⭐ increased size
                            zIndex: 5,
                            animation: "cloudFloat 6s ease-in-out infinite",
                        }}
                    />


                    {/* CUBE IMAGE */}
                    <img
                        src="/image/a469981764e096cd89aa55a1ee175b59bde60a67.png"
                        style={{
                            width: "clamp(260px, 40vw, 420px)",  // ⭐ Smaller & responsive
                            margin: "0 auto",
                            display: "block",
                            zIndex: 1,
                            position: "relative",
                            top: "35"
                        }}
                    />
                    {/* SECURITY STATUS — floating up-down */}
                    <div
                        style={{
                            position: "absolute",
                            top: "35%",
                            right: "5%",
                            background: "rgba(13, 21, 34, 0.85)",
                            borderRadius: "14px",
                            padding: "14px 20px",
                            color: "white",
                            border: "1px solid #1f2a3c",
                            width: "clamp(160px, 24vw, 190px)",
                            height: "clamp(70px, 24vw, 70px)",
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            zIndex: 5,
                            animation: "statusFloat 2s ease-in-out infinite",
                            backdropFilter: "blur(0px)", // optional like screenshot
                        }}
                    >
                        <img
                            src="public\image\ChatGPT Image Dec 10, 2025, 07_48_24 PM.png"
                            style={{
                                width: "clamp(22px, 3vw, 32px)",
                                height: "auto",
                            }}
                        />

                        <div style={{ lineHeight: "1.2" }}>
                            <div
                                style={{
                                    fontSize: "clamp(8px, 0.8vw, 11px)",
                                    opacity: 0.8,
                                }}
                            >
                                Security Status
                            </div>

                            <div
                                style={{
                                    fontSize: "clamp(8px, 0.8vw, 11px)",
                                    fontWeight: 500,
                                    whiteSpace: "nowrap",
                                }}
                            >
                                All Systems Protected
                            </div>
                        </div>
                    </div>


                    {/* RHCSA BADGE — floating up-down */}
                    <img
                        src="/image/f3174692c2ac0a22cb3611d18c195185c265750f.jpg"
                        style={{
                            width: "clamp(120px, 18vw, 180px)",
                            height: "clamp(120px, 18vw, 180px)",
                            // ⭐ SAME height → perfect square
                            objectFit: "cover",                   // keeps correct crop
                            objectPosition: "center",
                            position: "absolute",
                            bottom: "3%",
                            left: "0%",
                            border: "1px solid #ff2d2d",          // thicker red border like real badge
                            borderRadius: "18px",                 // matches the rounded-corner look
                            zIndex: 5,
                            animation: "badgeFloat 4s ease-in-out infinite",
                        }}
                    />




                    {/* EVENTS CARD */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "11%",
                            right: "5%",
                            background: "#0d1522",
                            padding: "14px 22px",
                            borderRadius: "16px",
                            border: "1px solid rgba(90,110,150,0.4)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "20px",
                            width: "clamp(170px, 22vw, 240px)",

                            zIndex: 9999,       // ⭐ SUPER HIGH — always visible above images  
                            position: "absolute",
                        }}
                    >
                        {/* LEFT SIDE */}
                        <div style={{ textAlign: "center" }}>
                            <h4
                                style={{
                                    color: "#4d6bff",
                                    margin: 0,
                                    fontSize: "clamp(14px, 2vw, 18px)",
                                }}
                            >
                                10M+
                            </h4>
                            <p
                                style={{
                                    fontSize: "clamp(10px, 1.2vw, 14px)",
                                    color: "#bbb",
                                    margin: 0,
                                }}
                            >
                                Events/Day
                            </p>
                        </div>

                        {/* DIVIDER */}
                        <div
                            style={{
                                width: "1px",
                                height: "45px",
                                background: "rgba(255,255,255,0.2)",
                            }}
                        ></div>

                        {/* RIGHT SIDE */}
                        <div style={{ textAlign: "center" }}>
                            <h4
                                style={{
                                    color: "#ff2d75",
                                    margin: 0,
                                    fontSize: "clamp(14px, 2vw, 18px)",
                                }}
                            >
                                50ms
                            </h4>
                            <p
                                style={{
                                    fontSize: "clamp(10px, 1.2vw, 14px)",
                                    color: "#bbb",
                                    margin: 0,
                                }}
                            >
                                Response
                            </p>
                        </div>
                    </div>



                </div>

            </div>
        </div>
    );
};

export default Header;
