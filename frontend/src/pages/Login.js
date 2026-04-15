import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") navigate("/admin");
      else if (res.data.role === "counselor") navigate("/counselor");
      else navigate("/student");
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* LEFT SIDE */}
      <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-10">
        <h1 className="text-4xl font-bold mb-4">MindCare Campus</h1>
        <p className="text-lg text-center max-w-md">
          AI powered mental health monitoring and psychological support
          system for higher education students.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex justify-center items-center bg-gray-100">
        <form
          onSubmit={submit}
          className="bg-white p-8 rounded-xl shadow-xl w-96"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Welcome Back 👋
          </h2>

          {error && (
            <div className="bg-red-100 text-red-600 p-2 mb-4 rounded">
              {error}
            </div>
          )}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <div className="relative mb-4">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              onClick={() => setShow(!show)}
              className="absolute right-3 top-3 cursor-pointer text-sm text-gray-500"
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          {/* FORGOT PASSWORD */}
          <p
          className="text-sm text-right text-indigo-600 cursor-pointer mb-4"
          onClick={()=>navigate("/forgot")}
          >
            Forgot password?
          </p>

          {/* BUTTON */}
          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded font-semibold transition"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Mental health matters ❤️
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
