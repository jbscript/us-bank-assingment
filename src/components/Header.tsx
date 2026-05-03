import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="minimal-header">
      <div className="brand-logo">US Bank</div>
      <div className="header-right">
        <a
          href="#"
          className="header-nav-link"
          onClick={(e) => {
            e.preventDefault();
            navigate("/dashboard");
          }}
        >
          Dashboard
        </a>
      </div>
    </header>
  );
};

export default Header;
