import React, { useState } from "react";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import "./styles.css";

function App() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="App">
      {showRegister ? (
        <RegisterScreen onShowLogin={() => setShowRegister(false)} />
      ) : (
        <LoginScreen onShowRegister={() => setShowRegister(true)} />
      )}
    </div>
  );
}

export default App;
