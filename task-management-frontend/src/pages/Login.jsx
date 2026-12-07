
import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { Link, useLocation } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const location = useLocation();

  const registrationSuccess =
  location.state?.registrationSuccess;


  const handleLogin = async (event) => {

    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {

      const response = await loginUser({
        email: email,
        password: password
      });

      const userData = response.data;

      // Store JWT token
      localStorage.setItem("token", userData.token);

      // Store logged-in user details
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: userData.id,
          name: userData.name,
          email: userData.email
        })
      );

      navigate("/dashboard");

      setSuccess(userData.message || "Login successful!");

      console.log("Login response:", userData);

    } catch (err) {

      if (err.response) {
        setError(
          err.response.data.message || "Invalid email or password"
        );
      } else {
        setError("Unable to connect to the server");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <h2>Task Management</h2>
      <h3>Login to your account</h3>
        {registrationSuccess && (
        <p className="success-message">
        Registration successful! Please log in.
        </p>
        )}

      <form onSubmit={handleLogin}>

        <div>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        {success && (
          <p style={{ color: "green" }}>{success}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>
      <p style={{ marginTop: "20px" }}>
        Don't have an account?{" "}
        <Link to="/register">Register here</Link>
      </p>

    </div>
  );
}

export default Login;
