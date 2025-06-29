import React, { useState } from "react";

function LoginScreen({ onShowRegister }) {
  // states...

  return (
    <div className="container">
      <div className="card">
        <h2>Login to InternLink</h2>
        <form onSubmit={handleSubmit}>
          {/* inputs */}
          <button type="submit">Log In</button>
        </form>
        <p
          className="link-text"
          onClick={onShowRegister}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') onShowRegister(); }}
        >
          Don't have an account? Sign up
        </p>
      </div>
    </div>
  );
}

export default LoginScreen;
