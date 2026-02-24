import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { BrainCircuit, Mail, Lock, ArrowRight, User } from "lucide-react";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await authService.register(username, email, password);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.message || "Failed to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6">

        {/* Logo */}
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-emerald-500 p-4 rounded-xl shadow-md">
            <BrainCircuit className="text-white w-6 h-6" />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800">
              Create an account
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Start your AI-powered learning experience
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Username */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              USERNAME
            </label>
            <div
              className={`mt-1 flex items-center border rounded-lg px-3 py-2 transition ${
                focusedField === "username"
                  ? "border-emerald-500 ring-1 ring-emerald-500"
                  : "border-gray-300"
              }`}
            >
              <User className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="John"
                className="w-full outline-none text-sm bg-transparent"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => setFocusedField("username")}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              EMAIL
            </label>
            <div
              className={`mt-1 flex items-center border rounded-lg px-3 py-2 transition ${
                focusedField === "email"
                  ? "border-emerald-500 ring-1 ring-emerald-500"
                  : "border-gray-300"
              }`}
            >
              <Mail className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="email"
                placeholder="john@timetoprogram.com"
                className="w-full outline-none text-sm bg-transparent"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              PASSWORD
            </label>
            <div
              className={`mt-1 flex items-center border rounded-lg px-3 py-2 transition ${
                focusedField === "password"
                  ? "border-emerald-500 ring-1 ring-emerald-500"
                  : "border-gray-300"
              }`}
            >
              <Lock className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full outline-none text-sm bg-transparent"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 transition text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 shadow-md disabled:opacity-70"
          >
            <span>{loading ? "Creating..." : "Create account"}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-emerald-600 hover:underline font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-xs text-gray-400 text-center w-full">
        By continuing, you agree to our Terms & Privacy Policy
      </div>
    </div>
  );
};

export default RegisterPage;
