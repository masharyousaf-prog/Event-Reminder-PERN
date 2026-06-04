import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser, clearError } from "../store/authSlice.js";
import { User, Mail, Lock, ArrowRight, AlertCircle, Loader2 } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  // Clear any leftover errors when the page loads
  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Using .unwrap() allows us to chain a .then() for navigation upon success
    dispatch(registerUser(formData))
      .unwrap()
      .then(() => {
        alert("Registration successful! Please login.");
        navigate("/login");
      })
      .catch(() => { /* Error is handled by Redux state */ });
  };

  return (
    <div className="glass-card" style={{ maxWidth: "450px", margin: "4rem auto" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "2rem", color: "var(--text-main)", marginBottom: "0.5rem" }}>Create Account</h2>
        <p style={{ color: "var(--text-muted)" }}>Sign up to start tracking your events.</p>
      </div>
      
      {error && (
        <div style={{ background: "#fef2f2", color: "var(--danger)", padding: "1rem", borderRadius: "12px", marginBottom: "1.5rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <AlertCircle size={20} /> {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", fontSize: "0.875rem" }}>Full Name</label>
          <div style={{ position: "relative" }}>
            <User style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} size={20} />
            <input type="text" name="name" className="input-field" style={{ width: "100%", paddingLeft: "3rem" }} placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          </div>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", fontSize: "0.875rem" }}>Email Address</label>
          <div style={{ position: "relative" }}>
            <Mail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} size={20} />
            <input type="email" name="email" className="input-field" style={{ width: "100%", paddingLeft: "3rem" }} placeholder="name@example.com" value={formData.email} onChange={handleChange} required />
          </div>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", fontSize: "0.875rem" }}>Password</label>
          <div style={{ position: "relative" }}>
            <Lock style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} size={20} />
            <input type="password" name="password" className="input-field" style={{ width: "100%", paddingLeft: "3rem" }} placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>
        </div>
        
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: "0.5rem" }}>
          {loading ? <Loader2 className="spinner" size={20} style={{ animation: "spin 1s linear infinite" }}/> : <><ArrowRight size={20} /> Register</>}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "2rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
        Already have an account? <Link to="/login" style={{ color: "var(--primary)", fontWeight: "600", textDecoration: "none" }}>Log in here</Link>
      </p>
    </div>
  );
};

export default Register;