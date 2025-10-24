import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useNavigate } from "react-router-dom";
import "./LoginScreen.css";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      const surveyRef = doc(db, "surveyResponses", uid);
      const surveySnap = await getDoc(surveyRef);

      if (surveySnap.exists()) {
        const surveyData = surveySnap.data();
        navigate("/mainpage", { state: { profileFilters: surveyData } });
      } else {
        navigate("/choose");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed: " + error.message);
    }
  };

  const goToRegister = () => {
    navigate("/register");
  };

  return (
    <div className="login-page">
      <h1 className="trainy-title">Trainy</h1>
      <div className="login-card">
        <h3 className="login-title">Sign In</h3>
        <form onSubmit={handleLogin}>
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
          <p className="login-link" onClick={goToRegister}>
            New to Trainy? Create an account for free.
          </p>
          <button type="submit" className="login-button">
            Let’s Go
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
