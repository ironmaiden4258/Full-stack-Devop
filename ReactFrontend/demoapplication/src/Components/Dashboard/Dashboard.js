import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
      </header>

      <nav className="dashboard-nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/analytics">Analytics</Link></li>
          <li><Link to="/settings">Settings</Link></li>
        </ul>
      </nav>

      <main className="dashboard-main">
        <section className="card">
          <h2>Users</h2>
          <p>120</p>
        </section>

        <section className="card">
          <h2>Sales</h2>
          <p>$5,000</p>
        </section>

        <section className="card">
          <h2>Performance</h2>
          <p>Good</p>
        </section>
      </main>

      <footer className="dashboard-footer">
        <p>&copy; 2025 Dashboard Example</p>
      </footer>
    </div>
  );
};

export default Dashboard;
