
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import instance from "../axios";
import { useAuth } from "../contexts/Auth";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import "../styles/login.css";

function LoginAdmin() {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { checkLoginStatus } = useAuth();

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await instance.post("/auth/login", data);

      const fallback =
        res.data.user.role === "admin" ? "/admin" : "/";

      await checkLoginStatus();

      navigate(location.state?.from || fallback, {
        replace: true,
      });

    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Banner */}
        <div className="login-banner">
          <div className="login-banner-content">
            <span>WELCOME BACK</span>

            <h1>
              Your Style.
              <br />
              Your Identity.
            </h1>

            <p>
              Sign in to discover the latest fashion trends
              and enjoy a seamless shopping experience.
            </p>
          </div>
        </div>

        {/* Login Form */}
        <div className="login-form-section">

          <div className="login-form-content">

            <div className="login-heading">
              <span>WELCOME BACK</span>
              <h2>Login Account</h2>
              <p>Enter your details to access your account.</p>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className="login-input-group">
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                  value={data.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Password */}
              <div className="login-input-group">
                <label htmlFor="password">Password</label>

                <div className="login-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    value={data.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                 <VisibilityIcon />
                    ) : (
                      
                       <VisibilityOffIcon />
                    )}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "LOGIN"}
              </button>

            </form>

            <div className="login-divider">
              <span></span>
              OR
              <span></span>
            </div>

            <p className="login-register">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>

            <p className="login-terms">
              Secure login. Your shopping journey starts here.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default LoginAdmin;
