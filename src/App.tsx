import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import SignUp from "./SignUp";
import Dashboard from "./Dashboard";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: replace with real auth call
    setTimeout(() => {
      setIsLoading(false);
      navigate("/dashboard");
    }, 800);
  };

  const handleGoogleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-light d-flex">
      <div className="col-lg-6 col-md-12 d-flex align-items-center justify-content-center p-4 bg-white">
        <div className="w-100" style={{ maxWidth: "400px" }}>
          <div className="mb-5">
            <div className="d-flex align-items-center mb-4">
              <div
                className="me-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#8B5CF6",
                  borderRadius: "8px",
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
            <h1 className="fw-bold text-dark mb-2">Welcome back</h1>
            <p className="text-muted">Please enter your details.</p>
          </div>

          <form onSubmit={handleEmailLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label text-dark fw-medium">
                Email address
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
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
                  type={showPassword ? "text" : "password"}
                  className="form-control form-control-lg"
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    paddingRight: "50px",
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

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                  style={{ accentColor: "#8B5CF6" }}
                />
                <label
                  className="form-check-label text-muted"
                  htmlFor="remember"
                >
                  Remember for 30 days
                </label>
              </div>
              <a
                href="#"
                className="text-decoration-none"
                style={{ color: "#8B5CF6" }}
              >
                Forgot password
              </a>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 mb-3"
              disabled={isLoading}
              style={{
                backgroundColor: "#8B5CF6",
                borderColor: "#8B5CF6",
                borderRadius: "8px",
                padding: "12px",
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn btn-outline-secondary w-100"
              style={{
                borderRadius: "8px",
                padding: "12px",
                fontSize: 16,
                fontWeight: 500,
                borderColor: "#E5E7EB",
              }}
            >
              <svg className="me-2" width="20" height="20" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
              </svg>
              Sign in with Google
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-decoration-none"
                style={{ color: "#8B5CF6" }}
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div
        className="col-lg-6 col-md-12 d-none d-lg-flex align-items-center justify-content-center p-5"
        style={{ backgroundColor: "#F3F4F6" }}
      >
        <div className="text-center">
          <div
            style={{
              width: 220,
              height: 160,
              background: "#1F2937",
              borderRadius: 12,
              border: "3px solid #E5E7EB",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}
