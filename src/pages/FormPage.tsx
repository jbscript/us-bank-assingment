import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";
import Header from "../components/Header";

const FormPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First Name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email";
    return newErrors;
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      navigate("/congratulations", { state: { formData } });
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="page-layout fade-in">
      <Header />

      <main className="main-content">
        <div className="form-container">
          <h1 className="title">Registration</h1>
          <p className="subtitle">Provide your details to continue.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <InputField
                label="First Name"
                type="text"
                id="firstName"
                name="firstName"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
              />
              <InputField
                label="Last Name"
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
              />
            </div>

            <InputField
              label="Phone"
              type="tel"
              id="phone"
              name="phone"
              placeholder="+91 000-0000"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
            />

            <InputField
              label="Email"
              type="email"
              id="email"
              name="email"
              placeholder="j.doe@tcs.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Button type="submit">Submit</Button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default FormPage;
