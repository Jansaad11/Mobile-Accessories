import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Footer() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation shortly after mount
    setTimeout(() => setAnimate(true), 50);
  }, []);

  return (
    <footer className={`bg-dark text-white pt-5 ${animate ? "animate-footer" : ""}`}>
      <Container fluid className="px-5">
        <Row className="gy-4">
          {/* Column 1 - Brand / Subscribe */}
          <Col md={3} className="footer-col animate-fadeUp delay-0">
            <h5 className="fw-bold">Exclusive</h5>
            <p className="mt-3 mb-1">Subscribe</p>
            <p className="small">Get 10% off your first order</p>
            <Form className="d-flex animate-slideLeft">
              <Form.Control
                type="email"
                placeholder="Enter your email"
                className="me-2"
              />
              <Button variant="outline-light">
                <i className="bi bi-send-fill"></i>
              </Button>
            </Form>
          </Col>

          {/* Column 2 - Support */}
          <Col md={3} className="footer-col animate-fadeUp delay-1">
            <h6 className="fw-bold">Support</h6>
            <p className="small mb-1">
              111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
            </p>
            <p className="small mb-1">exclusive@gmail.com</p>
            <p className="small">+88015-88888-9999</p>
          </Col>

          {/* Column 3 - Account */}
          <Col md={2} className="footer-col animate-fadeUp delay-2">
            <h6 className="fw-bold">Account</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-white text-decoration-none">My Account</a></li>
              <li><a href="#" className="text-white text-decoration-none">Login / Register</a></li>
              <li><a href="#" className="text-white text-decoration-none">Cart</a></li>
              <li><a href="#" className="text-white text-decoration-none">Wishlist</a></li>
              <li><a href="#" className="text-white text-decoration-none">Shop</a></li>
            </ul>
          </Col>

          {/* Column 4 - Quick Links */}
          <Col md={2} className="footer-col animate-fadeUp delay-3">
            <h6 className="fw-bold">Quick Link</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
              <li><a href="#" className="text-white text-decoration-none">Terms Of Use</a></li>
              <li><a href="#" className="text-white text-decoration-none">FAQ</a></li>
              <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          {/* Column 5 - Download App */}
          <Col md={2} className="footer-col animate-fadeUp delay-4">
            <h6 className="fw-bold">Download App</h6>
            <p className="small">Save $3 with App New User Only</p>
            <div className="d-flex flex-column">
              <img
                src="assets/Footer.png"
                alt="Google Play"
                className="mb-2 animate-bounce"
                width="180"
              />
            </div>

            {/* Social Icons */}
            <div className="mt-3 d-flex gap-3">
              {["facebook", "twitter", "instagram", "linkedin"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="text-white social-icon"
                >
                  <i className={`bi bi-${platform}`}></i>
                </a>
              ))}
            </div>
          </Col>
        </Row>

        <hr className="border-secondary mt-4" />
        <p className="text-center small text-secondary mb-0 pb-3">
          © {new Date().getFullYear()} Exclusive. All rights reserved.
        </p>
      </Container>

      {/* Animation Styles */}
      <style>{`
        .animate-footer {
          animation: fadeInUp 1s ease-in-out;
        }

        .animate-fadeUp {
          opacity: 0;
          transform: translateY(30px);
          animation: fadeUp 0.8s forwards;
        }

        .delay-0 { animation-delay: 0.2s; }
        .delay-1 { animation-delay: 0.4s; }
        .delay-2 { animation-delay: 0.6s; }
        .delay-3 { animation-delay: 0.8s; }
        .delay-4 { animation-delay: 1s; }

        .animate-slideLeft {
          animation: slideLeft 1s ease forwards;
        }

        .animate-bounce:hover {
          animation: bounce 0.8s;
        }

        .social-icon {
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .social-icon:hover {
          transform: scale(1.2);
          color: #ffc107;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
