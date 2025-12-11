import React from "react";

const TrainingSection = () => {
    return (
        <div
            style={{
                width: "100%",
                padding: "80px 0",
                background: "white",
                display: "flex",
                justifyContent: "center"
            }}
        >
            <div
                className="container"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "40px",
                    flexWrap: "wrap",
                }}
            >

                {/* LEFT IMAGE SECTION */}
                <div style={{ position: "relative", flex: "1 1 45%" }}>

                    {/* Rounded background shape */}
                    <div
                        style={{
                            width: "180px",
                            height: "180px",
                            background: "#e8edff",
                            borderRadius: "30px",
                            position: "absolute",
                            top: "-30px",
                            left: "-30px",
                            zIndex: 0,
                        }}
                    ></div>

                    {/* Main Class Image */}
                    <img
                        src="public\image\Train-the-trainer-Programs-8.14.19.jpg"
                        alt="Training"
                        style={{
                            width: "100%",
                            borderRadius: "15px",
                            position: "relative",
                            zIndex: 2,
                        }}
                    />

                    {/* Pass Rate Card */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "-60px",
                            right: "-17px",
                            background: "white",
                            padding: "18px 20px",
                            borderRadius: "15px",
                            display: "flex",
                            gap: "12px",
                            alignItems: "center",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                            zIndex: 3,
                            animation: "floatUpDown 2s ease-in-out infinite", // 🔥 floating animation
                        }}
                    >
                        <div
                            style={{
                                width: "45px",
                                height: "45px",
                                borderRadius: "10px",
                                background: "#ff4d4d20",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                color: "red",
                                fontSize: "22px",
                                fontWeight: "bold",
                            }}
                        >
                            🏆
                        </div>

                        <div>
                            <h3 style={{ margin: 0, fontWeight: "700" }}>98%</h3>
                            <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>
                                Pass Rate
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT TEXT SECTION */}
                <div style={{ flex: "1 1 45%" }}>

                    {/* Small Badge */}
                    <div
                        style={{
                            background: "#eef3ff",
                            padding: "10px 18px",
                            display: "inline-block",
                            borderRadius: "18px",
                            color: "#4a60ff",
                            fontWeight: 500,
                            marginBottom: "15px",
                        }}
                    >
                        🔍 About Our Training
                    </div>

                    {/* Heading */}
                    <h1
                        style={{
                            fontSize: "42px",
                            fontWeight: 700,
                            lineHeight: "1.2",
                            marginBottom: "20px",
                        }}
                    >
                        Hands-On{" "}
                        <span
                            style={{
                                background:
                                    "linear-gradient(90deg, rgba(59,42,155,1) 1%, rgba(198,33,217,1) 50%, rgba(91,28,237,1) 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                display: "inline-block",
                            }}
                        >
                            Enterprise
                        </span>

                        <br />

                        <span
                            style={{
                                background:
                                    "linear-gradient(90deg, rgba(155,42,57,1) 1%, rgba(198,33,217,1) 50%, rgba(237,28,73,1) 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                display: "inline-block",
                            }}
                        >
                            Training
                        </span>{" "}
                        for Real-World <br />Success
                    </h1>


                    {/* Description */}
                    <p style={{ fontSize: "18px", color: "#555", marginBottom: "30px" }}>
                        Our expert instructors bring years of enterprise experience to deliver
                        comprehensive Red Hat training. From foundational Linux skills to advanced
                        cloud architecture, we prepare you for industry certification and career
                        advancement.
                    </p>

                    {/* FEATURES */}
                    <div
    style={{
        display: "flex",
        gap: "50px",
        flexWrap: "wrap",
        marginTop: "30px",
        alignItems: "flex-start",
    }}
>
    {/* Expert Mentors */}
    <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
        <div
            style={{
                width: "50px",
                height: "50px",
                background: "#eef1ff",
                borderRadius: "14px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#4a60ff",
                fontSize: "24px",
                fontWeight: "normal",
            }}
        >
            👨‍🏫
        </div>

        <div>
            <h4 style={{ margin: "0 0 6px 0", fontWeight: "700" }}>
                Expert Mentors
            </h4>
            <p
                style={{
                    margin: 0,
                    fontSize: "14px",
                    lineHeight: "1.4",
                    color: "#555",
                }}
            >
                Industry veterans guide your
                <br />
                learning journey
            </p>
        </div>
    </div>

    {/* Practical Labs */}
    <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
        <div
            style={{
                width: "50px",
                height: "50px",
                background: "#ffe9e9",
                borderRadius: "14px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "red",
                fontSize: "24px",
            }}
        >
            💡
        </div>

        <div>
            <h4 style={{ margin: "0 0 6px 0", fontWeight: "700" }}>
                Practical Labs
            </h4>
            <p
                style={{
                    margin: 0,
                    fontSize: "14px",
                    lineHeight: "1.4",
                    color: "#555",
                }}
            >
                Real cloud environments
                <br />
                for hands-on practice
            </p>
        </div>
    </div>
</div>


                    {/* CTA BUTTON */}
                    <button
                        style={{
                            marginTop: "35px",
                            background: "#3f64ff",
                            padding: "14px 28px",
                            color: "white",
                            borderRadius: "10px",
                            border: "none",
                            fontSize: "16px",
                            fontWeight: "bold",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        }}
                    >
                        Explore Programs
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TrainingSection;
