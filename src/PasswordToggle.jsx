import React, { useState } from "react";
import "./PasswordToggle.css";

export default function PasswordToggle() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");

  const togglePassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className="password-container">
      <input
        type={passwordVisible ? "text" : "password"}
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={togglePassword}>
        {passwordVisible ? "Hide" : "Show"}
      </button>
    </div>
  );
}