import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import instance from "../axios";
import { useAuth } from "../contexts/Auth";

function LoginAdmin() {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { checkLoginStatus } = useAuth();

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await instance.post("/auth/login", data);
      const fallback =
        res.data.user.role === "admin" ? "/admin/product/add" : "/";
      checkLoginStatus();
      navigate(location.state?.from || fallback, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="centered h-80">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit}
      >
        {error && <p role="alert">{error}</p>}
        <div className="form-group ">
          <label
            class="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="email"
          >
            Email
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="email"
            name="email"
            id="email"
            value={data.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="pb-4 form-group">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="password"
            name="password"
            id="password"
            value={data.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="flex gap-4 items-center justify-between">
          <button
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Login
          </button>
          {/* <div   onClick={() => navigate('/register')} >
        Register
       </div> */}
          <nav>
            <Link to="/register">Register</Link>
          </nav>
        </div>
      </form>
    </div>
  );
}

export default LoginAdmin;
