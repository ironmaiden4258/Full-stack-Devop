import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; // Importing necessary components
import Registration from './Components/Registration/Registration'; // Import Registration component
import Login from './Components/Login/Login'; // Import Login component
import Dashboard from './Components/Dashboard/Dashboard';
import HomePage from './Components/Homepage/Homepage';
function App() {
  return (
    <Router>
      <div className="App">
        {/* Simple Navigation Menu */}
        <nav>
          <Link to="/login">Login</Link> |{" "}
          <Link to="/register">Register</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link> |{" "}
          <Link to="/homepage">Homepage</Link> |{" "}
        </nav>

        {/* Define Routes */}
        <Routes>
          <Route path="/" element={<Registration />} /> {/* Default route */}
          <Route path="/login" element={<Login />} /> {/* Login route */}
          <Route path="/register" element={<Registration />} /> {/* Register route */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/homepage" element={<HomePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

