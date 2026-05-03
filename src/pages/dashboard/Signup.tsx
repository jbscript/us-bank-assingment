import React, { useState } from "react";
import InputField from "../../components/InputField";
import Button from "../../components/Button";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log("Signup Form Data:", { name, email, password });
    // Clear form after logging
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="fade-in">
      <div className="card" style={{ margin: "0 auto", marginTop: "2rem" }}>
        <h2 className="title">Sign Up</h2>
        <p className="subtitle">Create a new account</p>
        <form onSubmit={handleSubmit}>
          <InputField
            label="Name"
            type="text"
            id="signup-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <InputField
            label="Email"
            type="email"
            id="signup-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <InputField
            label="Password"
            type="password"
            id="signup-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit">Sign Up</Button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
