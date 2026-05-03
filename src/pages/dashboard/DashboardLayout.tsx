import { Outlet, NavLink } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="page-layout fade-in">
      <header className="minimal-header">
        <div className="brand-logo">US Bank</div>
        <nav className="header-nav">
          <NavLink
            to="/dashboard/home"
            className={({ isActive }) =>
              isActive ? "header-nav-link active" : "header-nav-link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard/login"
            className={({ isActive }) =>
              isActive ? "header-nav-link active" : "header-nav-link"
            }
          >
            Login
          </NavLink>
          <NavLink
            to="/dashboard/signup"
            className={({ isActive }) =>
              isActive ? "header-nav-link active" : "header-nav-link"
            }
          >
            Signup
          </NavLink>
        </nav>
        <div className="header-right">
          <NavLink to="/" className="header-nav-link">
            Form
          </NavLink>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
