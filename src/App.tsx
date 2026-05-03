import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import FormPage from "./pages/FormPage";
import CongratulationsPage from "./pages/CongratulationsPage";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Login from "./pages/dashboard/Login";
import Signup from "./pages/dashboard/Signup";
import Home from "./pages/dashboard/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/congratulations" element={<CongratulationsPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
