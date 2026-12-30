import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Headset,
  LayoutDashboard,
  PlusCircle,
  Ticket,
  LogOut,
  RefreshCw,
  Clock,
  CheckCircle,
  AlertCircle,
  List,
} from "lucide-react";

import api from "../services/api";
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const username = localStorage.getItem("username") || "User";

  // Fetch tickets from backend
  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("tickets/");

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setTickets(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Ticket statistics
  const totalTickets = tickets.length;

  const openTickets = tickets.filter((t) => t.status === "Open").length;

  const inProgress = tickets.filter((t) => t.status === "In Progress").length;

  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;

  // Logout
  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  const getStatusClass = (status) => {
    return status?.toLowerCase().replaceAll(" ", "-");
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}

      <aside className="sidebar">
        <div className="sidebar-logo">
          <Headset size={32} />
          <h2>IT Helpdesk</h2>
        </div>

        <div className="sidebar-menu">
          <button
            className="sidebar-link active"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button className="sidebar-link" onClick={() => navigate("/tickets")}>
            <List size={20} />
            View All Tickets
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/create-ticket")}
          >
            <PlusCircle size={20} />
            Create Ticket
          </button>
        </div>

        <div className="sidebar-bottom">
          <button className="sidebar-link logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>

            <p>Welcome back, {username}!</p>
          </div>

          <button className="refresh-btn" onClick={fetchTickets}>
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Statistics Cards */}

        <div className="stats-grid">
          <div className="stat-card">
            <Ticket size={30} color="#a78bfa" />

            <h3>Total Tickets</h3>

            <h2>{totalTickets}</h2>
          </div>

          <div className="stat-card">
            <AlertCircle size={30} color="#22d3ee" />

            <h3>Open Tickets</h3>

            <h2>{openTickets}</h2>
          </div>

          <div className="stat-card">
            <Clock size={30} color="#facc15" />

            <h3>In Progress</h3>

            <h2>{inProgress}</h2>
          </div>

          <div className="stat-card">
            <CheckCircle size={30} color="#4ade80" />

            <h3>Resolved</h3>

            <h2>{resolvedTickets}</h2>
          </div>
        </div>

        {/* Recent Tickets */}

        <div className="recent-tickets">
          <div className="recent-header">
            <h2>Recent Tickets</h2>

            <button
              className="view-all-btn"
              onClick={() => navigate("/tickets")}
            >
              View All
            </button>
          </div>

          {loading ? (
            <p>Loading tickets...</p>
          ) : error ? (
            <p>{error}</p>
          ) : tickets.length === 0 ? (
            <p>No tickets available.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {tickets.slice(0, 5).map((ticket) => (
                    <tr key={ticket.id}>
                      <td>#{ticket.id}</td>

                      <td>{ticket.title}</td>

                      <td>{ticket.priority}</td>

                      <td>
                        <span
                          className={`status-badge ${getStatusClass(ticket.status)}`}
                        >
                          {ticket.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
