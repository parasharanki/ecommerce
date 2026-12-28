
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import instance from "../axios";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import "../styles/Register.css";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await instance.post("/auth/register", data);

      if (res.status === 201) {
        setData({ name: "", email: "", password: "" });
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">

        <div className="register-banner">
          <div className="banner-content">
            <span>DISCOVER YOUR STYLE</span>
            <h1>Fashion That Speaks You.</h1>
            <p>Explore the latest trends and find your perfect style.</p>
          </div>
        </div>

        <div className="register-form-section">
          <div className="register-form-content">

            <div className="register-heading">
              <span>WELCOME</span>
              <h2>Create Account</h2>
              <p>Join us and start your shopping journey.</p>
            </div>

            {error && <p className="register-error">{error}</p>}

            <form onSubmit={handleSubmit}>

              <div className="register-input-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={data.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="register-input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={data.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="register-input-group">
                <label htmlFor="password">Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    value={data.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                 <VisibilityIcon />
                    ) : (
                      
                       <VisibilityOffIcon />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="register-submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "CREATE ACCOUNT"}
              </button>

            </form>

            <div className="register-divider">
              <span></span>
              OR
              <span></span>
            </div>

            <p className="register-login">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

            <p className="register-terms">
              By creating an account, you agree to our Terms & Conditions.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;
