import React, { useState } from "react";

function RegisterScreen({ onShowLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registering:", form);
    // Add backend call here
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Your InternLink Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Sign Up</button>
        </form>
        <p
          className="link-text"
          onClick={onShowLogin}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') onShowLogin(); }}
        >
          Already have an account? Log in
        </p>
      </div>
    </div>
  );
}

export default RegisterScreen;
