import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterScreen = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Only one function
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

      navigate("/choose")
    } catch (error) {
      alert("Error registering: " + error.message);
    }
  };

  const goToLogin = () => {
    navigate("/");
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.welcome}>Welcome to InternLink</h2>
      <form onSubmit={handleRegister} style={styles.form}>
        <h3 style={styles.title}>Make An Account</h3>

        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <p style={{ ...styles.loginText, textAlign: "center" }}>
          <span
            onClick={goToLogin}
            style={{ color: "green", cursor: "pointer", fontWeight: "600" }}
          >
            Been here before? Login!
          </span>
        </p>

        <button type="submit" style={styles.button}>
          Lets Go!
        </button>
      </form>
    </div>
  );
};

const styles = {
  page: {
    maxWidth: "350px",
    margin: "40px auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  welcome: {
    fontWeight: "600",
    fontSize: "18px",
    marginBottom: "20px",
  },
  form: {
    backgroundColor: "white",
    padding: "25px 30px",
    borderRadius: "30px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    fontWeight: "600",
    fontSize: "20px",
    marginBottom: "15px",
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
  loginText: {
    color: "green",
    fontSize: "14px",
    marginBottom: "20px",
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

export default RegisterScreen;
