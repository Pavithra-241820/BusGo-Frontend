
import { Link } from "react-router-dom";
import "./login.css";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🚌 BusGo</div>

        <h1>Welcome Back!</h1>
        <p>Login to continue your journey.</p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />

          <button type="submit">Login →</button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
