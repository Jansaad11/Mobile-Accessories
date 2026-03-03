import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Navbar,
  Nav,
  Container,
  Form,
  FormControl,
  Button,
  Dropdown,
} from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

function CustomNavbar() {
  return (
    <>
      {/* Top Offer Bar */}
      <div
        className="d-flex justify-content-between align-items-center px-4 py-2 animate-slideDown"
        style={{
          background: "linear-gradient(90deg, #007bff, #6610f2)",
          color: "white",
          fontWeight: "600",
          letterSpacing: "0.06em",
          fontSize: "0.85rem",
          userSelect: "none",
          boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div>
          Summer Sale on All Swim Suits + Free Express Delivery –{" "}
          <span className="fw-bold text-warning">50% OFF!</span>{" "}
          <a
            href="#"
            className="text-white fw-bold text-decoration-underline ms-2"
            style={{ transition: "color 0.3s ease" }}
            onMouseEnter={(e) => (e.target.style.color = "#ffc107")}
            onMouseLeave={(e) => (e.target.style.color = "white")}
          >
            Shop Now
          </a>
        </div>
        <Dropdown>
          <Dropdown.Toggle
            variant="outline-light"
            id="dropdown-basic"
            size="sm"
            className="text-white border-0"
            style={{ fontWeight: "600", letterSpacing: "0.05em" }}
          >
            English
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item>English</Dropdown.Item>
            <Dropdown.Item>Urdu</Dropdown.Item>
            <Dropdown.Item>Arabic</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      {/* Main Navbar */}
      <Navbar
        expand="lg"
        className="shadow-sm sticky-top animate-fadeIn"
        style={{
          backgroundColor: "#fff",
          borderBottom: "1px solid #eaeaea",
          zIndex: 1050,
        }}
      >
        <Container>
          {/* Logo */}
          <Navbar.Brand
            as={Link}
            to="/"
            className="d-flex align-items-center fw-bold"
            style={{
              fontSize: "1.8rem",
              letterSpacing: "0.12em",
              color: "#6610f2",
              animation: "glowPulse 3s infinite",
            }}
          >
            <i
              className="bi bi-lightning-charge-fill me-2"
              style={{
                color: "#fd7e14",
                fontSize: "1.9rem",
                filter: "drop-shadow(0 0 6px #fd7e14)",
                transition: "transform 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
            Exclusive
          </Navbar.Brand>

          {/* Toggle for mobile */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          {/* Nav links and search */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav
              className="mx-auto"
              style={{
                fontWeight: "600",
                letterSpacing: "0.07em",
                fontSize: "1.1rem",
              }}
            >
              {[
                { path: "/", label: "Home" },
                { path: "/contact", label: "Contact" },
                { path: "/about", label: "About" },
                { path: "/signup", label: "Sign Up" },
              ].map(({ path, label }) => (
                <Nav.Link
                  key={label}
                  as={NavLink}
                  to={path}
                  end={path === "/"}
                  className="nav-link-custom mx-3"
                >
                  {label}
                  <span className="nav-underline"></span>
                </Nav.Link>
              ))}
            </Nav>

            {/* Search */}
            <Form className="d-flex align-items-center">
              <FormControl
                type="search"
                placeholder="Search products..."
                className="me-3 rounded-pill border-primary shadow-sm"
                style={{
                  minWidth: "220px",
                  padding: "10px 18px",
                  fontSize: "0.95rem",
                  transition: "box-shadow 0.3s ease",
                }}
                onFocus={(e) => (e.target.style.boxShadow = "0 0 12px #6610f2")}
                onBlur={(e) => (e.target.style.boxShadow = "none")}
              />
              <Button
                variant="primary"
                className="rounded-circle d-flex justify-content-center align-items-center shadow"
                style={{ width: "40px", height: "40px" }}
                aria-label="Search"
              >
                <i className="bi bi-search fs-5" />
              </Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Custom Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes glowPulse {
          0% { text-shadow: 0 0 6px #fd7e14; }
          50% { text-shadow: 0 0 12px #fd7e14, 0 0 20px #6610f2; }
          100% { text-shadow: 0 0 6px #fd7e14; }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.8s ease-out;
        }

        .nav-link-custom {
          position: relative;
          color: #6c757d;
          transition: color 0.3s ease;
        }

        .nav-link-custom.active {
          color: #6610f2 !important;
        }

        .nav-link-custom:hover {
          color: #6610f2;
        }

        .nav-underline {
          content: "";
          position: absolute;
          bottom: -6px;
          left: 50%;
          width: 0%;
          height: 3px;
          background-color: #6610f2;
          border-radius: 3px;
          transition: width 0.3s ease, left 0.3s ease;
        }

        .nav-link-custom:hover .nav-underline {
          width: 100%;
          left: 0;
        }
      `}</style>
    </>
  );
}

export default CustomNavbar;
