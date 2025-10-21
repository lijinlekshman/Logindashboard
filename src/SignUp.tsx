import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="min-h-screen bg-light d-flex">
      {/* Left Panel - Illustration (hidden on mobile) */}
      <div
        className="col-lg-6 col-md-12 d-none d-lg-flex align-items-center justify-content-center p-5"
        style={{ backgroundColor: "#F3F4F6" }}
      >
        <div className="text-center">
          <div
            className="mx-auto mb-4"
            style={{
              width: 200,
              height: 200,
              background: "#8B5CF6",
              borderRadius: 24,
            }}
          />
          <h4 className="text-muted">Create your LetsGo account</h4>
        </div>
      </div>

      {/* Right Panel - Sign Up Form */}
      <div className="col-lg-6 col-md-12 d-flex align-items-center justify-content-center p-4 bg-white">
        <div className="w-100" style={{ maxWidth: 420 }}>
          {/* Brand */}
          <div className="d-flex align-items-center mb-4">
            <div
              className="me-3 d-flex align-items-center justify-content-center"
              style={{
                width: 40,
                height: 40,
                backgroundColor: "#8B5CF6",
                borderRadius: 8,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
            <h3 className="mb-0 fw-bold text-dark">LetsGo</h3>
          </div>

          <h1 className="fw-bold text-dark mb-2">Create account</h1>
          <p className="text-muted">Join us and start your journey.</p>

          <form onSubmit={handleSubmit} className="mt-4">
            <div className="mb-3">
              <label htmlFor="name" className="form-label text-dark fw-medium">
                Full name
              </label>
              <input
                id="name"
                className="form-control form-control-lg"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  border: "1px solid #E5E7EB",
                  borderRadius: 8,
                  padding: "12px 16px",
                }}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label text-dark fw-medium">
                Email address
              </label>
              <input
                id="email"
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  border: "1px solid #E5E7EB",
                  borderRadius: 8,
                  padding: "12px 16px",
                }}
              />
            </div>

            <div className="mb-3">
              <label
                htmlFor="password"
                className="form-label text-dark fw-medium"
              >
                Password
              </label>
              <div className="position-relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control form-control-lg"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    border: "1px solid #E5E7EB",
                    borderRadius: 8,
                    padding: "12px 16px",
                    paddingRight: 50,
                  }}
                />
                <button
                  type="button"
                  className="btn btn-link position-absolute end-0 top-50 translate-middle-y me-3 p-0"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ border: "none", background: "none" }}
                >
                  <svg
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="confirm"
                className="form-label text-dark fw-medium"
              >
                Confirm password
              </label>
              <input
                id="confirm"
                type="password"
                className="form-control form-control-lg"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{
                  border: "1px solid #E5E7EB",
                  borderRadius: 8,
                  padding: "12px 16px",
                }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 mb-3"
              disabled={isLoading}
              style={{
                backgroundColor: "#8B5CF6",
                borderColor: "#8B5CF6",
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              {isLoading ? "Creating account..." : "Create account"}
            </button>

            <div className="text-center">
              <span className="text-muted">Already have an account? </span>
              <Link
                to="/"
                className="text-decoration-none"
                style={{ color: "#8B5CF6" }}
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
