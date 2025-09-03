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
          <p>420</p>
        </section>

        <section className="card">
          <h2>Sales</h2>
          <p>Rs.15,000</p>
        </section>

        <section className="card">
          <h2>Performance</h2>
          <p>Great</p>
        </section>
      </main>

      <footer className="dashboard-footer">
        <p>&copy; 2025 Dashboard</p>
      </footer>
    </div>
  );
};

export default Dashboard;
