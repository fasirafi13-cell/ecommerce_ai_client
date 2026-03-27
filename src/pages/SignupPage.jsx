import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const SignupPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const user = {
      fullName: form.fullName,
      email: form.email,
      phoneNumber: form.phoneNumber,
      password: form.password
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="center-page" style={{background: "#1e1e2f"}}>
      <form className="card" onSubmit={handleSubmit}>
        <h2 style={{color: "white", textAlign: "center"}}>Sign Up</h2>

        <input className="input" name="fullName" placeholder="Full Name" onChange={handleChange} required />
        <input className="input" name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input className="input" name="phoneNumber" placeholder="Phone Number" onChange={handleChange} required />
        <input className="input" name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input className="input" name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />

        <button className="btn" type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignupPage;
