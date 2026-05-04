import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../utils/supabaseClient";
import "../styles/styles.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        navigate("/");
        return;
      }

      const userId = data.session.user.id;

      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", userId)
        .single();

      if (profile?.name) {
        setUserName(profile.name);
      }
    };

    checkUser();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {/* 🔝 Top Bar */}
      <div className="topbar">
        <div className="app-name">Life Tracker</div>

        <div className="user-section">
          <div
            className="user-icon"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            👤
          </div>

          {showDropdown && (
            <div className="dropdown">
            <p className="dropdown-name">{userName}</p>
            <hr />
          
            <button onClick={() => navigate("/profile")}>
              Profile
            </button>
          
            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
          )}
        </div>
      </div>

      {/* 🧩 Main Card */}
      <div className="dashboard-card">
        <h1 className="dashboard-title">Welcome, {userName} 🎉</h1>

        <p className="dashboard-text">
          You are successfully logged into Life Tracker.
        </p>
      </div>
    </div>
  );
}
