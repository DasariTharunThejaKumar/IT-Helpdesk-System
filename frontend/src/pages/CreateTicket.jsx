import { useEffect, useState } from "react";
import {
  Ticket,
  Send,
  ArrowLeft,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./CreateTicket.css";

function CreateTicket() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    department: "",
    priority: "Medium",
  });

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await api.get("departments/");

        setDepartments(
          Array.isArray(response.data)
            ? response.data
            : response.data.results || [],
        );
      } catch (err) {
        console.error(err);
        setError("Unable to load departments.");
      }
    };

    fetchDepartments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("tickets/", {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        department: Number(formData.department),
      });

      setSuccess("Ticket created successfully!");

      setFormData({
        title: "",
        description: "",
        department: "",
        priority: "Medium",
      });
    } catch (err) {
      console.error("Create ticket error:", err);

      const details = err.response?.data;

      setError(
        details
          ? JSON.stringify(details)
          : "Unable to create ticket. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-ticket-page">
      <div className="create-ticket-container">
        <button className="back-button" onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="create-ticket-header">
          <Ticket size={32} />

          <div>
            <h1>Create New Ticket</h1>
            <p>Submit a new IT support request.</p>
          </div>
        </div>

        {error && (
          <div className="ticket-error">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {success && (
          <div className="ticket-success">
            <CheckCircle size={20} />
            {success}
          </div>
        )}

        <form className="create-ticket-form" onSubmit={handleSubmit}>
          <label htmlFor="title">Ticket Title</label>

          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter ticket title"
            maxLength={200}
            required
          />

          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the issue in detail"
            rows={5}
            required
          />

          <label htmlFor="department">Department</label>

          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>

            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>

          <label htmlFor="priority">Priority</label>

          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          <button
            className="submit-ticket-button"
            type="submit"
            disabled={loading}
          >
            <Send size={18} />
            {loading ? "Submitting..." : "Submit Ticket"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateTicket;
