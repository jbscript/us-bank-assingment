import { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";

const CongratulationsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { formData?: Record<string, string> };

  useEffect(() => {
    if (!state?.formData) {
      navigate("/", { replace: true });
    }
  }, [state, navigate]);

  if (!state?.formData) {
    return null; // Will redirect in useEffect
  }

  const { formData } = state;

  return (
    <div className="page-layout fade-in">
      <Header />

      <main className="main-content">
        <div className="form-container">
          <h1
            className="title"
            style={{ textAlign: "center", marginBottom: "1rem" }}
          >
            Success
          </h1>
          <p className="subtitle" style={{ textAlign: "center" }}>
            Your details have been received.
          </p>

          <div
            className="results"
            style={{ marginTop: "2rem", marginBottom: "3rem" }}
          >
            <div
              className="result-item"
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #ebebeb",
              }}
            >
              <div className="minimal-label" style={{ marginBottom: 0 }}>
                First Name
              </div>
              <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>
                {formData.firstName}
              </div>
            </div>
            <div
              className="result-item"
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #ebebeb",
              }}
            >
              <div className="minimal-label" style={{ marginBottom: 0 }}>
                Last Name
              </div>
              <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>
                {formData.lastName}
              </div>
            </div>
            <div
              className="result-item"
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #ebebeb",
              }}
            >
              <div className="minimal-label" style={{ marginBottom: 0 }}>
                Phone
              </div>
              <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>
                {formData.phone}
              </div>
            </div>
            <div
              className="result-item"
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #ebebeb",
              }}
            >
              <div className="minimal-label" style={{ marginBottom: 0 }}>
                Email
              </div>
              <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>
                {formData.email}
              </div>
            </div>
          </div>

          <Link
            to="/dashboard"
            className="minimal-btn"
            style={{
              textDecoration: "none",
              display: "block",
              textAlign: "center",
            }}
          >
            Go to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
};

export default CongratulationsPage;
