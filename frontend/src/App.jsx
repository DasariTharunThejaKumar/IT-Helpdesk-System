import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateTicket from "./pages/CreateTicket";
import ViewTickets from "./pages/ViewTickets";

import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("access"),
  );

  // Login Function
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");

    setIsAuthenticated(false);
  };

  return (
    <Routes>
      {/* Login Page */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      {/* Dashboard Page */}
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? (
            <Dashboard onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Create Ticket Page */}
      <Route
        path="/create-ticket"
        element={
          isAuthenticated ? <CreateTicket /> : <Navigate to="/login" replace />
        }
      />

      {/* View All Tickets Page */}
      <Route
        path="/tickets"
        element={
          isAuthenticated ? <ViewTickets /> : <Navigate to="/login" replace />
        }
      />

      {/* Default Page */}
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />

      {/* Unknown URL */}
      <Route
        path="*"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />
    </Routes>
  );
}

export default App;
