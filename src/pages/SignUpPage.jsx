// SignUpPage.jsx
import React, { useState, useEffect } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiUsers } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ikigaiLogo from '../assets/images/Ikigai.jpg';
import '../pages/SignUpPage.css'

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [fadeIn, setFadeIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign up submission
  };

  return (
    <div className="background_img">
      <div className={`signup-container ${fadeIn ? 'fade-in' : ''}`}>
        {/* Left Side*/}
        <div className="leftside">
          <div className="welcome-content">
            <div className="logo-section">
              <div className="logo-circle">
                <img src={ikigaiLogo} alt="Ikigai Logo" />
              </div>
              <h1>Ikigai</h1>
              <p className="tagline">Live your life. Simply</p>
            </div>
          </div>
        </div>

        {/* Right Side*/}
        <div className="rightside">
          <div className="glass-container">
            <h3>Create Account</h3>
            <p className="form-subtitle">
              Fill in your details to get started
            </p>

            <div className="signup-form">
              <div className="input-group">
                <label htmlFor="name">Full Name</label>
                <div className="input-wrapper">
                  <FiUser className="input-icon" />
                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="role">Role</label>
                <div className="input-wrapper">
                  <FiUsers className="input-icon" />
                  <select
                    id="role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="role-select"
                    required
                  >
                    <option value="" disabled>Select your role</option>
                    <option value="admin">Admin</option>
                    <option value="cashier">Cashier</option>
                    <option value="dining-staff">Dining Staff</option>
                    <option value="kitchen-staff">Kitchen Staff</option>
                    <option value="cafe-staff">Cafe Staff</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="confirm-password">Confirm Password</label>
                <div className="input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="confirm-password"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </div>

              <button onClick={handleSubmit} className="submit-btn">
                Create Account
              </button>

              <div className="divider">
                <span>or</span>
              </div>

              <button 
                type="button" 
                className="switch-mode-btn" 
                onClick={() => navigate('/')}
              >
                Already have an account? Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;