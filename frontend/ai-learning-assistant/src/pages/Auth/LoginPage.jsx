import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import authService from "../../services/authService";
import { BrainCircuit, Mail, Lock, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { token, user } = await authService.login(email, password);
      login(user, token);
      toast.success("Logged in successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to login. Please check your credentials.");
      toast.error(err.message || "Failed to login.");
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
              Welcome back
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Sign in to continue your journey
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
                placeholder="you@example.com"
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
            <span>{loading ? "Signing in..." : "Sign in"}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Signup */}
        <p className="text-center text-sm text-gray-500">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-emerald-600 hover:underline font-medium"
          >
            Sign up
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

export default LoginPage;
