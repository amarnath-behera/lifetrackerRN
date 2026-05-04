import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/styles.css";
import { validateRegister } from "../utils/validation";
import { supabase } from "../utils/supabaseClient";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear error while typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateRegister(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        // 🔐 Step 1: Register user
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
        });

        if (error) {
          alert("Auth Error: " + error.message);
          return;
        }

        const user = data.user;

        // 🗂️ Step 2: Insert profile
        const { error: profileError } = await supabase.from("profiles").insert([
          {
            id: user.id,
            name: formData.name,
            email: formData.email,
            mobile: formData.mobile,
            gender: formData.gender,
            password: formData.password,
          },
        ]);

        if (profileError) {
          alert("Profile Error: " + profileError.message);
          return;
        }

        // ✅ Step 3: Auto login + redirect
        if (data.session) {
          alert("Registration successful! Logged in.");
          navigate("/dashboard");
        } else {
          // Email confirmation enabled case
          alert("Registration successful! Please check your email to verify.");
        }
      } catch (err) {
        alert("Unexpected Error: " + err.message);
      }
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Create Account</h2>
        <p className="subtitle">Join Life Tracker</p>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          {/* Mobile */}
          <div className="form-group">
            <label>Mobile</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter your mobile number"
              value={formData.mobile}
              onChange={handleChange}
            />
            {errors.mobile && <span className="error">{errors.mobile}</span>}
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <span className="error">{errors.gender}</span>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <span className="error">{errors.password}</span>
            )}
          </div>

          <button className="btn">Register</button>

          <div style={{ marginTop: "15px", textAlign: "center" }}>
            <span>Already have an account? </span>
            <Link to="/">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
