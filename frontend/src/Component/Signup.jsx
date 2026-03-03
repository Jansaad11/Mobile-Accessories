import React from "react";

function Signup() {
  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center px-3 animated-bg"
      style={{
        background: "linear-gradient(135deg, #a8edea, #fed6e3)",
        padding: "2rem",
        animation: "bgShift 12s ease-in-out infinite",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4 p-md-5 animate-fadeInUp"
        style={{
          maxWidth: "480px",
          width: "100%",
          backdropFilter: "blur(12px)",
          background: "rgba(255, 255, 255, 0.85)",
          borderRadius: "1.25rem",
          boxShadow: "0 8px 32px rgba(31, 38, 135, 0.37)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
        }}
      >
        {/* Header */}
        <div className="text-center mb-5">
          <h2
            className="fw-bold neon-text"
            style={{ letterSpacing: "0.1em", color: "#6f42c1" }}
          >
            Create Your Account
          </h2>
          <p
            className="text-muted small"
            style={{ fontWeight: "500", letterSpacing: "0.05em" }}
          >
            Sign up to unlock exclusive mobile deals and offers.
          </p>
        </div>

        {/* Form */}
        <form>
          {/* Input Fields */}
          {[
            {
              label: "Full Name",
              id: "name",
              type: "text",
              placeholder: "John Doe",
              icon: "person-fill",
            },
            {
              label: "Email Address",
              id: "email",
              type: "email",
              placeholder: "you@example.com",
              icon: "envelope-fill",
            },
            {
              label: "Password",
              id: "password",
              type: "password",
              placeholder: "Create a password",
              icon: "lock-fill",
            },
            {
              label: "Confirm Password",
              id: "confirmPassword",
              type: "password",
              placeholder: "Repeat your password",
              icon: "shield-lock-fill",
            },
          ].map(({ label, id, type, placeholder, icon }) => (
            <div key={id} className="mb-4 position-relative">
              <label htmlFor={id} className="form-label fw-semibold" style={{ color: "#5a4d7f" }}>
                {label}
              </label>
              <div className="input-group shadow-sm rounded">
                <span className="input-group-text bg-white border-end-0" style={{ color: "#6f42c1" }}>
                  <i className={`bi bi-${icon}`}></i>
                </span>
                <input
                  type={type}
                  className="form-control border-start-0 animated-input"
                  id={id}
                  placeholder={placeholder}
                  required
                />
              </div>
            </div>
          ))}

          {/* Terms */}
          <div className="form-check mb-4">
            <input className="form-check-input" type="checkbox" id="terms" required />
            <label className="form-check-label small" htmlFor="terms" style={{ color: "#5a4d7f" }}>
              I agree to the{" "}
              <a href="/terms" className="text-decoration-underline" style={{ color: "#6f42c1" }}>
                Terms & Conditions
              </a>
            </label>
          </div>

          {/* Submit */}
          <div className="d-grid mb-3">
            <button
              type="submit"
              className="btn btn-gradient-primary fw-semibold rounded-pill py-2"
              style={{
                background: "linear-gradient(90deg, #7b2ff7, #f107a3)",
                border: "none",
                boxShadow: "0 4px 15px rgba(241, 7, 163, 0.6)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Sign Up
            </button>
          </div>
        </form>

        {/* Login Link */}
        <p className="text-center text-muted mt-3 small" style={{ fontWeight: "500", color: "#5a4d7f" }}>
          Already have an account?{" "}
          <a
            href="/login"
            className="fw-semibold text-decoration-none"
            style={{ color: "#7b2ff7", transition: "color 0.3s" }}
            onMouseEnter={(e) => (e.target.style.color = "#f107a3")}
            onMouseLeave={(e) => (e.target.style.color = "#7b2ff7")}
          >
            Log in here
          </a>
        </p>
      </div>

      {/* Scoped CSS for Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bgShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }

        .neon-text {
          text-shadow: 0 0 5px #a259ff, 0 0 10px #7b2ff7, 0 0 20px #f107a3;
        }

        .animated-input:focus {
          box-shadow: 0 0 10px #a259ff;
          border-color: #a259ff;
        }
      `}</style>
    </div>
  );
}

export default Signup;
