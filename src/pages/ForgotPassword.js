import React from "react";
import { Link } from "react-router-dom";
import "../styles/styles.css";

export default function ForgotPassword() {
  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Reset Password</h2>
        <p className="subtitle">Enter your email</p>

        <form>
          <div className="form-group">
            <input type="email" placeholder="Enter your email" />
          </div>

          <button className="btn">Send Reset Link</button>

          <div style={{ marginTop: "15px", textAlign: "center" }}>
            <Link to="/">Back to Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
