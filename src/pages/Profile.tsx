import React, { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import "../styles/styles.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
  });

  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (!error && data) {
      setProfile(data);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        name: profile.name,
        mobile: profile.mobile,
        gender: profile.gender,
      })
      .eq("id", user.id);

    if (error) {
      alert("Update failed: " + error.message);
    } else {
      alert("Profile updated successfully!");
      setIsEditing(false);
    }
  };

  return (
    <div className="page-container">

      {/* 🔝 Top Breadcrumb Bar */}
      <div className="page-header">
        <div className="breadcrumb">
          <span onClick={() => navigate("/dashboard")}>🏠 Home</span>
          <span> / </span>
          <span className="active">Profile</span>
        </div>
      </div>

      {/* 🧩 Center Card */}
      <div className="container">
        <div className="card">
          <h2 className="title">My Profile</h2>

          {/* Name */}
          <div className="form-group">
            <label>Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input value={profile.email} disabled />
          </div>

          {/* Mobile */}
          <div className="form-group">
            <label>Mobile</label>
            <input
              name="mobile"
              value={profile.mobile}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {!isEditing ? (
            <button className="btn" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          ) : (
            <button className="btn" onClick={handleUpdate}>
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}