import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Eye,
  RefreshCw,
  X,
  Ticket,
  Save,
  UserCheck,
} from "lucide-react";

import api from "../services/api";
import "./ViewTickets.css";

function ViewTickets() {
  const navigate = useNavigate();

  // Logged-in user information
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const isAdmin = currentUser.is_superuser === true;
  const isStaff = currentUser.is_staff === true;

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const [selectedTicket, setSelectedTicket] = useState(null);

  const [newStatus, setNewStatus] = useState("");
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");
  const [success, setSuccess] = useState("");

  const [staff, setStaff] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [assigning, setAssigning] = useState(false);

  // Comment states
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);
  const [postingComment, setPostingComment] = useState(false);
  const [commentError, setCommentError] = useState("");

  // Admin or assigned staff can update status
  const canUpdateStatus =
    isAdmin ||
    (isStaff && selectedTicket?.assigned_to_name === currentUser.username);

  // Fetch tickets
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
      setError("Unable to load tickets. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch staff members
  const fetchStaff = async () => {
    if (!isAdmin) return;

    try {
      const response = await api.get("staff/");

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setStaff(data);
    } catch (err) {
      console.error("Unable to load staff:", err);
      setStaff([]);
    }
  };

  useEffect(() => {
    fetchTickets();

    if (isAdmin) {
      fetchStaff();
    }
  }, []);

  // Fetch ticket comments
  const fetchComments = async (ticketId) => {
    try {
      setCommentLoading(true);
      setCommentError("");

      const response = await api.get(`tickets/${ticketId}/comments/`);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setComments(data);
    } catch (err) {
      console.error(err);
      setCommentError("Unable to load comments.");
    } finally {
      setCommentLoading(false);
    }
  };

  // Post a new comment
  const postComment = async () => {
    if (!selectedTicket || !commentText.trim() || postingComment) {
      return;
    }

    try {
      setPostingComment(true);
      setCommentError("");
      setSuccess("");

      await api.post(`tickets/${selectedTicket.id}/comments/`, {
        message: commentText.trim(),
      });

      setCommentText("");
      setSuccess("Comment posted successfully!");

      await fetchComments(selectedTicket.id);
    } catch (err) {
      console.error(err);
      setCommentError("Unable to post comment.");
    } finally {
      setPostingComment(false);
    }
  };

  // Open ticket details
  const openTicket = (ticket) => {
    setSelectedTicket(ticket);
    setNewStatus(ticket.status);

    setSelectedStaff(ticket.assigned_to ? String(ticket.assigned_to) : "");

    setUpdateError("");
    setSuccess("");
    setComments([]);
    setCommentText("");
    setCommentError("");

    fetchComments(ticket.id);
  };

  // Close ticket details
  const closeTicket = () => {
    setSelectedTicket(null);
    setUpdateError("");
    setSuccess("");
    setComments([]);
    setCommentText("");
    setCommentError("");
  };

  // Update ticket status
  const updateTicketStatus = async () => {
    if (!selectedTicket || !canUpdateStatus || updating || assigning) {
      return;
    }

    try {
      setUpdating(true);
      setUpdateError("");
      setSuccess("");

      await api.patch(`tickets/${selectedTicket.id}/status/`, {
        status: newStatus,
      });

      setSelectedTicket((previous) => ({
        ...previous,
        status: newStatus,
      }));

      setSuccess("Ticket status updated successfully!");

      await fetchTickets();
    } catch (err) {
      console.error(err);

      if (err.response?.status === 403) {
        setUpdateError(
          "Only an admin or assigned staff member can update this ticket.",
        );
      } else if (err.response?.status === 401) {
        setUpdateError("Session expired. Please log in again.");
      } else {
        setUpdateError("Unable to update ticket status.");
      }
    } finally {
      setUpdating(false);
    }
  };

  // Assign ticket to staff
  const assignTicket = async () => {
    if (
      !isAdmin ||
      !selectedTicket ||
      !selectedStaff ||
      assigning ||
      updating
    ) {
      return;
    }

    try {
      setAssigning(true);
      setUpdateError("");
      setSuccess("");

      await api.patch(`tickets/${selectedTicket.id}/assign/`, {
        assigned_to: Number(selectedStaff),
      });

      const assignedStaff = staff.find(
        (member) => String(member.id) === selectedStaff,
      );

      setSelectedTicket((previous) => ({
        ...previous,
        assigned_to: Number(selectedStaff),
        assigned_to_name: assignedStaff?.username || "Staff",
      }));

      setSuccess("Ticket assigned successfully!");

      await fetchTickets();
    } catch (err) {
      console.error(err);

      if (err.response?.status === 403) {
        setUpdateError("Only admin accounts can assign tickets.");
      } else if (err.response?.status === 401) {
        setUpdateError("Session expired. Please log in again.");
      } else {
        setUpdateError("Unable to assign ticket. Please try again.");
      }
    } finally {
      setAssigning(false);
    }
  };

  // Search and filter tickets
  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = status === "All" || ticket.status === status;

    const matchesPriority = priority === "All" || ticket.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusClass = (value) => {
    return value?.toLowerCase().replaceAll(" ", "-");
  };

  return (
    <div className="view-tickets-page">
      {/* Page Header */}
      <div className="view-tickets-header">
        <div>
          <button
            className="back-button"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <h1>All Tickets</h1>

          <p>Search, filter and manage support tickets.</p>
        </div>

        <button
          className="refresh-button"
          onClick={() => {
            fetchTickets();

            if (isAdmin) {
              fetchStaff();
            }
          }}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Search and Filters */}
      <div className="ticket-filters">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by ticket title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="All">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      {/* Ticket List */}
      <div className="tickets-container">
        <div className="tickets-heading">
          <Ticket size={22} />

          <h2>Ticket List</h2>

          <span className="ticket-count">{filteredTickets.length} Tickets</span>
        </div>

        {loading ? (
          <p>Loading tickets...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : filteredTickets.length === 0 ? (
          <p>No tickets found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="tickets-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>#{ticket.id}</td>

                    <td>{ticket.title}</td>

                    <td>
                      <span
                        className={`priority-badge ${getStatusClass(
                          ticket.priority,
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          ticket.status,
                        )}`}
                      >
                        {ticket.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="view-button"
                        onClick={() => openTicket(ticket)}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Ticket Details Popup */}
      {selectedTicket && (
        <div className="ticket-modal-overlay">
          <div className="ticket-modal">
            <div className="modal-header">
              <h2>Ticket Details</h2>

              <button
                className="close-button"
                onClick={closeTicket}
                disabled={updating || assigning || postingComment}
              >
                <X size={22} />
              </button>
            </div>

            <div className="modal-content">
              <p>
                <strong>Ticket ID:</strong> #{selectedTicket.id}
              </p>

              <p>
                <strong>Title:</strong> {selectedTicket.title}
              </p>

              <p>
                <strong>Description:</strong> {selectedTicket.description}
              </p>

              <p>
                <strong>Priority:</strong> {selectedTicket.priority}
              </p>

              <p>
                <strong>Current Status:</strong> {selectedTicket.status}
              </p>

              <p>
                <strong>Created By:</strong>{" "}
                {selectedTicket.created_by_name || "N/A"}
              </p>

              <p>
                <strong>Assigned To:</strong>{" "}
                {selectedTicket.assigned_to_name || "Not Assigned"}
              </p>

              {/* Admin Only - Staff Assignment */}
              {isAdmin && staff.length > 0 && (
                <div className="status-update-section">
                  <p>
                    <strong>Assign to Staff:</strong>
                  </p>

                  <select
                    className="status-update-select"
                    value={selectedStaff}
                    onChange={(e) => {
                      setSelectedStaff(e.target.value);
                      setSuccess("");
                      setUpdateError("");
                    }}
                    disabled={updating || assigning}
                  >
                    <option value="">Select Staff Member</option>

                    {staff.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.username}
                      </option>
                    ))}
                  </select>

                  <button
                    className="update-status-btn"
                    onClick={assignTicket}
                    disabled={
                      updating ||
                      assigning ||
                      !selectedStaff ||
                      selectedStaff === String(selectedTicket.assigned_to || "")
                    }
                  >
                    <UserCheck size={18} />
                    {assigning ? "Assigning..." : "Assign Ticket"}
                  </button>
                </div>
              )}

              {/* Admin and Assigned Staff Only */}
              {canUpdateStatus && (
                <div className="status-update-section">
                  <p>
                    <strong>Change Status:</strong>
                  </p>

                  <select
                    className="status-update-select"
                    value={newStatus}
                    onChange={(e) => {
                      setNewStatus(e.target.value);
                      setSuccess("");
                      setUpdateError("");
                    }}
                    disabled={updating || assigning}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>

                  <button
                    className="update-status-btn"
                    onClick={updateTicketStatus}
                    disabled={
                      updating ||
                      assigning ||
                      newStatus === selectedTicket.status
                    }
                  >
                    <Save size={18} />
                    {updating ? "Updating..." : "Update Status"}
                  </button>
                </div>
              )}

              {/* Comments Section */}
              <div className="comments-section">
                <h3>Comments</h3>

                {commentLoading ? (
                  <p>Loading comments...</p>
                ) : comments.length === 0 ? (
                  <p>No comments yet.</p>
                ) : (
                  comments.map((comment) => (
                    <div className="comment-item" key={comment.id}>
                      <p>
                        <strong>{comment.author_name || "User"}</strong>
                      </p>

                      <p>{comment.message}</p>

                      <small>
                        {comment.created_at
                          ? new Date(comment.created_at).toLocaleString()
                          : ""}
                      </small>
                    </div>
                  ))
                )}

                <h4>Add Comment</h4>

                <textarea
                  className="comment-input"
                  placeholder="Write your comment here..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={3}
                  disabled={postingComment}
                />

                <button
                  className="update-status-btn"
                  onClick={postComment}
                  disabled={
                    postingComment || commentLoading || !commentText.trim()
                  }
                >
                  <Save size={18} />
                  {postingComment ? "Posting..." : "Post Comment"}
                </button>

                {commentError && (
                  <p className="error-message">{commentError}</p>
                )}
              </div>

              {success && <p className="update-success-message">{success}</p>}

              {updateError && <p className="error-message">{updateError}</p>}
            </div>

            <button
              className="modal-close-btn"
              onClick={closeTicket}
              disabled={updating || assigning || postingComment}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewTickets;
