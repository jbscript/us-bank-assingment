const Home = () => {
  return (
    <div className="fade-in">
      <div className="card" style={{ maxWidth: "100%" }}>
        <h1 className="title" style={{ fontSize: "2.5rem" }}>
          Welcome to Dashboard!
        </h1>
        <p
          className="subtitle"
          style={{ fontSize: "1.2rem", marginBottom: "1rem" }}
        >
          This is the central hub of your US Bank application
        </p>
      </div>
    </div>
  );
};

export default Home;
