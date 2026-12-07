
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboardSummary } from "../services/dashboardService";
import { Link } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {

      const response = await getDashboardSummary();

      setSummary(response.data);

    } catch (err) {

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/", { replace: true });
        return;
      }

      setError("Unable to load dashboard data.");

    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/", { replace: true });
  };

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  const cards = [
    {
      title: "Total Tasks",
      value: summary.totalTasks
    },
    {
      title: "Completed",
      value: summary.completedTasks
    },
    {
      title: "In Progress",
      value: summary.inProgressTasks
    },
    {
      title: "Pending",
      value: summary.pendingTasks
    },
    {
      title: "Overdue",
      value: summary.overdueTasks
    }
  ];

  return (

    <div className="dashboard-container">
      <h2>Overview</h2>
      <h2>Task Summary</h2>

      <div className="dashboard-grid">

        {cards.map((card) => (

          <div className="dashboard-card" key={card.title}>

            <h3>{card.title}</h3>

            <p>{card.value}</p>

          </div>

        ))}

      </div>
      

    </div>
  );
}

export default Dashboard;
