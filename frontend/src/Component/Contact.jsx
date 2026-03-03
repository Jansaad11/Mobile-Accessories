import React, { useEffect } from "react";

function Contact() {
  // Scroll Animation Effect
  useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
          } else {
            // Reset animation when element leaves viewport
            entry.target.classList.remove("animate-fade-up");
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="position-relative">
      {/* Hero Section */}
      <section
        className="text-white text-center py-5 animate-on-scroll"
        style={{
          background: "linear-gradient(135deg, #3a3a3a, #6610f2)",
          fontSize: "0.9rem",
        }}
      >
        <div className="container">
          <h1 className="fw-bold neon-glow" style={{ fontSize: "2.4rem" }}>
            Contact Us
          </h1>
          <p
            className="lead mt-3"
            style={{ fontSize: "1rem", maxWidth: "600px", margin: "0 auto" }}
          >
            We'd love to hear from you! Whether you have questions, feedback, or
            partnership ideas — we're here.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="container pb-5 pt-4">
        <div className="row g-4">
          {/* Contact Information */}
          <div className="col-md-5 animate-on-scroll">
            <div className="p-4 rounded futuristic-card h-100">
              <h5 className="fw-bold mb-3 border-bottom pb-2">Get in Touch</h5>
              <p>
                <i className="bi bi-geo-alt-fill text-primary me-2 pulse-icon"></i>
                <strong>Address:</strong> <br />
                123 Main Street, Silicon Valley, CA 90210
              </p>
              <p>
                <i className="bi bi-envelope-fill text-danger me-2 pulse-icon"></i>
                <strong>Email:</strong> <br />
                support@exclusive.com
              </p>
              <p>
                <i className="bi bi-telephone-fill text-success me-2 pulse-icon"></i>
                <strong>Phone:</strong> <br />
                +1 (234) 567-890
              </p>
              <p>
                <i className="bi bi-clock-fill text-warning me-2 pulse-icon"></i>
                <strong>Hours:</strong> <br />
                Mon – Fri: 9:00 AM – 6:00 PM
              </p>
              <div className="mt-4">
                <h6 className="fw-bold mb-2">Follow Us</h6>
                <div className="d-flex gap-3 fs-5">
                  <a
                    href="#"
                    className="text-decoration-none text-primary pulse-icon"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a
                    href="#"
                    className="text-decoration-none text-info pulse-icon"
                  >
                    <i className="bi bi-twitter"></i>
                  </a>
                  <a
                    href="#"
                    className="text-decoration-none text-danger pulse-icon"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a
                    href="#"
                    className="text-decoration-none text-dark pulse-icon"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7 animate-on-scroll delay-2">
            <div className="p-4 rounded futuristic-card h-100">
              <h5 className="fw-bold mb-3 border-bottom pb-2">
                Send Us a Message
              </h5>
              <form>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="form-control input-focus-glow"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="form-control input-focus-glow"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="form-control input-focus-glow"
                    placeholder="e.g. Product Inquiry"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="form-control input-focus-glow"
                    rows="5"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 btn-lg glowing-button"
                >
                  <i className="bi bi-send me-2"></i>Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        className="py-5 border-top animate-on-scroll delay-3"
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          borderRadius: "1rem",
        }}
      >
        <div className="container text-center">
          <h2
            className="fw-semibold mb-3 neon-title"
            style={{
              fontSize: "2rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: "'Cinzel', serif",
            }}
          >
            Visit Our Store
          </h2>
          <p
            className="mb-4 mx-auto"
            style={{
              maxWidth: "520px",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "#444",
            }}
          >
            Experience our world-class service and exclusive products in person
            at our flagship store.
          </p>
          <div
            className="ratio ratio-16x9 rounded-4"
            style={{
              border: "2px solid #a07fff",
              boxShadow:
                "0 8px 24px rgba(160, 127, 255, 0.3), 0 0 10px rgba(160, 127, 255, 0.4) inset",
            }}
          >
            <iframe
              src="https://maps.google.com/maps?q=Karachi%2C%20Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
              title="Exclusive Store Location"
              style={{
                border: 0,
                borderRadius: "1rem",
                filter: "drop-shadow(0 0 12px rgba(160, 127, 255, 0.6))",
              }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Styles */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.6; }
        }

        .animate-on-scroll {
          opacity: 0;
        }

        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }

        .delay-2 { animation-delay: 0.3s; }
        .delay-3 { animation-delay: 0.6s; }

        .neon-glow {
          color: #fff;
          text-shadow: 0 0 5px #fff, 0 0 15px #a259ff, 0 0 25px #6610f2;
        }

        .glowing-button {
          background-color: #6610f2;
          border: none;
          box-shadow: 0 0 10px #a259ff, 0 0 20px #6610f2;
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .glowing-button:hover {
          box-shadow: 0 0 15px #a259ff, 0 0 30px #6610f2;
          transform: translateY(-2px);
        }

        .pulse-icon {
          animation: pulse 2.5s infinite ease-in-out;
        }

        .futuristic-card {
          background: linear-gradient(145deg, #f5f5f5, #ffffff);
          border: 1px solid #ddd;
          box-shadow: 0 4px 20px rgba(160, 127, 255, 0.2);
          border-radius: 1rem;
          transition: transform 0.3s ease;
        }

        .futuristic-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 28px rgba(160, 127, 255, 0.35);
        }

        .input-focus-glow:focus {
          border-color: #a259ff;
          box-shadow: 0 0 10px rgba(160, 127, 255, 0.6);
        }

        .neon-title {
          text-shadow: 0 0 5px #a259ff, 0 0 10px #6610f2;
        }
      `}</style>
    </div>
  );
}

export default Contact;
