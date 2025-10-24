// src/RegisterScreen.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "./LoginScreen.css"; // ✅ reuse same sleek CSS

const RegisterScreen = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        firstName,
        lastName,
        email,
      });

      navigate("/choose");
    } catch (error) {
      alert("Error registering: " + error.message);
    }
  };

  return (
    <div className="login-page">
      {/* ✅ identical Trainy header to LoginScreen */}
      <h1
        className="login-title"
        style={{
          background: "linear-gradient(135deg, #43a047, #2e7d32)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "800",
          fontSize: "2.5rem",
          textAlign: "center",
          marginBottom: "30px",
          letterSpacing: "1px",
        }}
      >
        Trainy
      </h1>

      <div className="login-card">
        <h2 className="login-subtitle">Create Account</h2>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="login-input"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="login-input"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />

          <p className="login-link-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/")} className="login-link">
              Sign in here
            </span>
          </p>

          <button type="submit" className="login-button">
            Let’s Go
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterScreen;
