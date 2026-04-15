import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        "http://localhost:5000/api/auth/reset-password",
        { email, password }
      );
      setMsg("Password updated! Redirecting...");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setMsg("User not found");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-xl shadow w-96"
      >
        <h2 className="text-xl font-bold mb-4">Reset Password 🔑</h2>

        {msg && (
          <div className="mb-3 text-sm text-indigo-600">
            {msg}
          </div>
        )}

        <input
          type="email"
          placeholder="Enter email"
          className="w-full border p-3 rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="New password"
          className="w-full border p-3 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-indigo-600 text-white p-3 rounded">
          Update Password
        </button>

        <p
          className="text-sm mt-4 text-blue-600 cursor-pointer"
          onClick={() => navigate("/")}
        >
          Back to login
        </p>
      </form>
    </div>
  );
}

export default ForgotPassword;
