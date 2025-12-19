import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const e = {};

    if (!fullName.trim())
      e.fullName = "Full name is required";
    else if (fullName.length < 3)
      e.fullName = "Minimum 3 characters";

    if (!email.trim())
      e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email";

    if (!password)
      e.password = "Password is required";
    else if (password.length < 6)
      e.password = "Minimum 6 characters";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const clearForm = () => {
    setFullName("");
    setEmail("");
    setPassword("");
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await api.post("/auth/register", {
        fullName,
        email,
        password,
      });

      clearForm(); // ✅ clear after success
      alert("Registration successful. Please login.");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="card w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              className={`input ${
                errors.fullName ? "input-error" : ""
              }`}
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            {errors.fullName && (
              <p className="text-sm text-red-600 mt-1">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <input
              className={`input ${
                errors.email ? "input-error" : ""
              }`}
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <input
              type="password"
              className={`input ${
                errors.password ? "input-error" : ""
              }`}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">
                {errors.password}
              </p>
            )}
          </div>

          <button className="btn-primary w-full">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
