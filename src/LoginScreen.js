
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useNavigate } from "react-router-dom";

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

      const userDocRef = doc(db, "users", uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const data = userDoc.data();
        if (
          data.field && data.location && data.availability &&
          data.shiftHours && data.paid !== undefined && data.companySize
        ) {
          // All survey fields are filled
          navigate("/main");
        } else {
          // Incomplete survey
          navigate("/choose");
        }
      } else {
        // New user, send to survey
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
    <div style={styles.page}>
      <h2 style={styles.welcome}>Welcome to InternLink</h2>
      <div style={styles.card}>
        <h3 style={styles.title}>Login</h3>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          <p style={styles.linkText} onClick={goToRegister}>
            New to InternLink? Make account in 1 minute for free!
          </p>
          <button type="submit" style={styles.button}>
            Lets Go!
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  page: {
    maxWidth: "350px",
    margin: "40px auto",
    fontFamily: "'Maven Pro', sans-serif",
  },
  welcome: {
    fontWeight: "600",
    fontSize: "18px",
    marginBottom: "20px",
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    padding: "25px 30px",
    borderRadius: "30px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    fontWeight: "600",
    fontSize: "20px",
    marginBottom: "15px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px 15px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#f0f0f0",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  linkText: {
    color: "green",
    fontSize: "14px",
    marginBottom: "20px",
    textAlign: "center",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "green",
    color: "white",
    fontWeight: "700",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
};

export default LoginScreen;
