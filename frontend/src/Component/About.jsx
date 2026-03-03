import React, { useEffect } from "react";

// ✅ Google Fonts
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Poppins:wght@300;400;500;600&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

function About() {
  // Scroll animation observer
  useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.dataset.delay) {
              entry.target.classList.add(
                `fade-up-delay-${entry.target.dataset.delay}`
              );
            }
            entry.target.classList.add("fade-up");
          } else {
            entry.target.classList.remove("fade-up");
            if (entry.target.dataset.delay) {
              entry.target.classList.remove(
                `fade-up-delay-${entry.target.dataset.delay}`
              );
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-light position-relative" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Hero Section */}
      <section
        className="py-5 text-center text-white position-relative overflow-hidden animate-on-scroll"
        style={{
          background: "linear-gradient(135deg, #5a4b8b, #8e54e9)",
          clipPath: "ellipse(150% 100% at 50% 0%)",
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <h1
            className="display-5 fw-bold mb-2 text-flicker"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            About <span className="text-warning">Exclusive</span>
          </h1>
          <p
            className="lead fw-light"
            style={{ maxWidth: 550, margin: "0 auto", fontSize: "1rem" }}
          >
            Discover the essence of <strong>Exclusive</strong> — where passion
            meets innovation, and technology transforms everyday experiences
            into extraordinary moments.
          </p>
        </div>
        <svg
          className="position-absolute bottom-0 start-0 w-100"
          style={{ height: "100px", zIndex: 1 }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#ffffff"
            fillOpacity="0.7"
            d="M0,224L60,197.3C120,171,240,117,360,112C480,107,600,149,720,160C840,171,960,149,1080,133.3C1200,117,1320,107,1380,101.3L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </section>

      {/* Mission & Vision */}
      <section className="container py-5 animate-on-scroll">
        <div className="row align-items-center g-4">
          <div className="col-lg-6 order-lg-2">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
              alt="Teamwork"
              className="img-fluid rounded shadow float-parallax"
              loading="lazy"
            />
          </div>
          <div className="col-lg-6 order-lg-1">
            <h3
              className="fw-bold mb-3 text-gradient-primary"
              style={{
                fontFamily: "'Merriweather', serif",
                fontSize: "1.6rem",
              }}
            >
              Our Mission & Vision
            </h3>
            <p
              className="text-muted mb-2"
              style={{ fontSize: "0.95rem", lineHeight: 1.6 }}
            >
              At <strong>Exclusive</strong>, we aim to revolutionize how people
              experience technology by delivering premium-quality mobile
              products and accessories with unparalleled service and dedication.
            </p>
            <p
              className="text-muted mb-3"
              style={{ fontSize: "0.95rem", lineHeight: 1.6 }}
            >
              Our vision is to build a thriving community fueled by innovation,
              trust, and exceptional customer experiences, making technology
              accessible and exciting for everyone.
            </p>
            <blockquote
              className="blockquote ps-3 border-start border-3 border-primary fst-italic text-primary"
              style={{ fontSize: "0.9rem", maxWidth: 400 }}
            >
              "Innovation distinguishes between a leader and a follower." – Steve
              Jobs
            </blockquote>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-5 animate-on-scroll">
        <div className="container text-center mb-4">
          <h2
            className="fw-bold mb-2 text-gradient-primary"
            style={{
              fontFamily: "'Merriweather', serif",
              fontSize: "1.8rem",
            }}
          >
            Why Choose <span className="text-gradient-primary">Exclusive?</span>
          </h2>
          <p
            className="text-muted mx-auto"
            style={{ maxWidth: 650, fontSize: "0.95rem" }}
          >
            We're redefining tech shopping by blending cutting-edge products
            with exceptional services — designed to elevate your everyday
            lifestyle.
          </p>
        </div>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4 animate-on-scroll" data-delay="1">
              <div className="border rounded-3 p-4 text-center shadow-sm h-100 d-flex flex-column align-items-center justify-content-center hover-scale card-glow">
                <i className="bi bi-lightning-charge-fill fs-2 text-gradient-primary mb-3"></i>
                <h5 className="fw-semibold mb-2">Lightning-Fast Delivery</h5>
                <p className="text-muted" style={{ fontSize: "0.85rem" }}>
                  Experience express delivery that gets your latest tech in your
                  hands swiftly and securely.
                </p>
              </div>
            </div>
            <div className="col-md-4 animate-on-scroll" data-delay="2">
              <div className="border rounded-3 p-4 text-center shadow-sm h-100 d-flex flex-column align-items-center justify-content-center hover-scale card-glow">
                <i className="bi bi-shield-lock-fill fs-2 text-success mb-3"></i>
                <h5 className="fw-semibold mb-2">100% Secure Shopping</h5>
                <p className="text-muted" style={{ fontSize: "0.85rem" }}>
                  Your safety is our priority with top-notch encryption and
                  trusted payment gateways.
                </p>
              </div>
            </div>
            <div className="col-md-4 animate-on-scroll" data-delay="3">
              <div className="border rounded-3 p-4 text-center shadow-sm h-100 d-flex flex-column align-items-center justify-content-center hover-scale card-glow">
                <i className="bi bi-people-fill fs-2 text-warning mb-3"></i>
                <h5 className="fw-semibold mb-2">24/7 Customer Support</h5>
                <p className="text-muted" style={{ fontSize: "0.85rem" }}>
                  Friendly and knowledgeable experts ready to assist you anytime,
                  day or night.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className="py-5 position-relative text-white animate-on-scroll"
        style={{
          background: "radial-gradient(circle at center, #6610f2 0%, #310078 90%)",
        }}
      >
        <div className="bg-orb"></div>
        <div className="container text-center">
          <div className="row g-4">
            <div className="col-6 col-md-3">
              <h2 className="fw-bold" style={{ fontSize: "2rem", fontFamily: "'Merriweather', serif" }}>500K+</h2>
              <p className="small text-light opacity-75">Happy Customers</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold" style={{ fontSize: "2rem", fontFamily: "'Merriweather', serif" }}>1M+</h2>
              <p className="small text-light opacity-75">Products Delivered</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold" style={{ fontSize: "2rem", fontFamily: "'Merriweather', serif" }}>99.9%</h2>
              <p className="small text-light opacity-75">Customer Satisfaction</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold" style={{ fontSize: "2rem", fontFamily: "'Merriweather', serif" }}>24/7</h2>
              <p className="small text-light opacity-75">Support Availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="text-white text-center py-5 animate-on-scroll"
        style={{
          background: "linear-gradient(90deg, #a259ff 0%, #6610f2 100%)",
        }}
      >
        <div className="container">
          <h2
            className="fw-bold mb-3"
            style={{
              fontFamily: "'Merriweather', serif",
              fontSize: "2rem",
            }}
          >
            Ready to Shop Smarter?
          </h2>
          <p
            className="mb-4 fw-light"
            style={{ maxWidth: 500, margin: "0 auto", fontSize: "1rem" }}
          >
            Join thousands of satisfied users who trust <strong>Exclusive</strong>{" "}
            to power their tech journey with style and reliability.
          </p>
          <a
            href="/shop"
            className="btn btn-light btn-lg px-4 rounded-pill fw-semibold shadow"
            style={{
              letterSpacing: "0.04em",
              boxShadow:
                "0 0 10px rgba(255,255,255,0.4), 0 0 20px #a259ff",
              transition: "box-shadow 0.3s ease-in-out",
            }}
          >
            Explore Our Store
          </a>
        </div>
      </section>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }
          20%, 24%, 55% { opacity: 0.3; }
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }

        @keyframes pulseOrb {
          0%, 100% { transform: scale(1); opacity: 0.08; }
          50% { transform: scale(1.4); opacity: 0.15; }
        }

        .text-flicker {
          animation: flicker 3s infinite linear alternate;
          text-shadow: 0 0 5px #a259ff, 0 0 10px #6610f2, 0 0 20px #a259ff;
        }

        .float-parallax {
          animation: float 6s ease-in-out infinite;
        }

        .card-glow:hover {
          box-shadow: 0 0 12px rgba(162, 89, 255, 0.6), 0 0 24px rgba(102, 16, 242, 0.5);
          transform: scale(1.03);
          transition: 0.4s ease;
        }

        .bg-orb {
          position: absolute;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: radial-gradient(circle, #a259ff 0%, transparent 70%);
          top: 50%;
          left: 10%;
          z-index: 0;
          animation: pulseOrb 5s ease-in-out infinite;
          filter: blur(30px);
        }

        /* Scroll animations */
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
        }

        .fade-up {
          animation: fadeUp 0.8s ease forwards;
        }

        .fade-up-delay-1 {
          animation-delay: 0.2s;
        }
        .fade-up-delay-2 {
          animation-delay: 0.4s;
        }
        .fade-up-delay-3 {
          animation-delay: 0.6s;
        }

        .text-gradient-primary {
          background: linear-gradient(45deg, #6610f2, #a259ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hover-scale {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-scale:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 14px rgba(102, 16, 242, 0.25);
        }
      `}</style>
    </div>
  );
}

export default About;
