import "./Header.css";

function Header({ studentCount, passingCount }) {
  const failingCount = studentCount - passingCount;

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-brand">
          {/* <span className="header-badge">LIVE</span>
          <span className="header-label">Academic Dashboard</span> */}
        </div>
        <div className="header-meta">
          <span className="header-meta-item">
            Session: <strong>2025–26</strong>
          </span>
        </div>
      </div>

      <div className="header-main">
        <h1 className="header-title">
          Student
          <br />
          <span className="header-title-accent">Scoreboard</span>
        </h1>
        <p className="header-subtitle">Number laga do babuji. 🙏</p>
      </div>

      <div className="header-stats">
        <div className="stat-card">
          <span className="stat-value">{studentCount}</span>
          <span className="stat-label">Total Students</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-card">
          <span className="stat-value stat-pass">{passingCount}</span>
          <span className="stat-label">Passing</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-card">
          <span className="stat-value stat-fail">{failingCount}</span>
          <span className="stat-label">Failing</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
