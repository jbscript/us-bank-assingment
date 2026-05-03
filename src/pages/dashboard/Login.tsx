import React, { useState } from "react";
import InputField from "../../components/InputField";
import Button from "../../components/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log("Login Form Data:", { email, password });
    // Clear form after logging
    setEmail("");
    setPassword("");
  };

  return (
    <div className="fade-in">
      <div className="card" style={{ margin: "0 auto", marginTop: "2rem" }}>
        <h2 className="title">Login</h2>
        <p className="subtitle">Sign in to your account</p>
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email"
            type="email"
            id="login-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <InputField
            label="Password"
            type="password"
            id="login-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit">Login</Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
