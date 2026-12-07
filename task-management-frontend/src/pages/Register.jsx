
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {

    event.preventDefault();
    setError("");
    setLoading(true);

    try {

      await registerUser(formData);

      navigate("/", {
        state: { registrationSuccess: true }
      });

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="login-container">

      <h2>Task Management</h2>
      <h3>Create your account</h3>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <form onSubmit={handleSubmit}>

        <div className="form-group">

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

        </div>

        <div className="form-group">

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

        </div>

        <div className="form-group">

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            minLength="8"
            required
          />

        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Register"}
        </button>

      </form>

      <p style={{ marginTop: "20px" }}>
        Already have an account?{" "}
        <Link to="/">Login here</Link>
      </p>

    </div>
  );
}

export default Register;
