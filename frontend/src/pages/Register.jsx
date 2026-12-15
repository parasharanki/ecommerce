import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import instance from "../axios";

function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await instance.post("/auth/register", data);
      if (res.status == 201) {
        setData({ name: "", email: "", password: "" });
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }
  function handleNavLoginPage() {
    navigate("/login");
  }

  return (
    <div className="centered h-80">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit}
      >
        {error && <p role="alert">{error}</p>}
        <div className="flex flex-col space-y-4 ">
          <div className="form-group p-2">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="email"
            >
              Name
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="name"
              name="name"
              id="name"
              value={data.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group p-2">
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
          <div class="pb-4" className="form-group">
            <label
              class="block text-gray-700 text-sm font-bold mb-2"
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
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="submit"
            >
              Register
            </button>

            {/* <div  onClick={() => navigate('/login')} >Login</div> */}
            <nav>
              <Link to="/login">Login</Link>
            </nav>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Register;
