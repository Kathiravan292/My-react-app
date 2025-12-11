import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">

        {/* Logos */}
        <a className="navbar-brand d-flex align-items-center" href="#">

  <img
    src="/image/866bf6926f189dc26c2543290eb322328036ffdb.png"
    alt="Logo 1"
    className="logo-img"
    style={{
      backgroundColor: "white",
      padding: "5px",
      borderRadius: "6px",
      marginRight: "15px"   // <-- space between images
    }}
  />

  <img
    src="/image/dfce7df5e1674e772420c50fb68e718436ba08a9.png"
    alt="Logo 2"
    className="logo-img"
    style={{
      backgroundColor: "white",
      padding: "5px",
      borderRadius: "6px"
    }}
  />

</a>


        {/* Mobile Menu */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu + Buttons */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Center Menu */}
          <ul className="navbar-nav mx-auto menu-items">
            <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#">HawkStack’s Approach</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Red Hat Services</a></li>
            <li className="nav-item"><a className="nav-link" href="#">RHCSA Certification</a></li>
          </ul>

          {/* Right Buttons */}
          <div className="d-flex align-items-center">

  {/* CONTACT BUTTON */}
  <button
    className="btn me-3"
    style={{
      background: "transparent",
      color: "white",
      border: "1px solid #555",
      padding: "8px 22px",
      borderRadius: "20px"
    }}
  >
    Contact
  </button>

  {/* TALK TO LEARNING TEAM (BLUE BUTTON) */}
  <button
    className="btn"
    style={{
      background: "#4d6bff",
      color: "white",
      padding: "8px 26px",
      borderRadius: "20px",
      border: "none"
    }}
  >
    Talk to Learning Team
  </button>

</div>



        </div>
      </div>
    </nav>
  );
};

export default Navbar;
