import React, { useState, useEffect } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from "react-icons/fi";
import ikigaiLogo from '../assets/images/Ikigai.jpg';
import '../pages/LoginPage.css'

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="background_img">
      <div className={`login-container ${fadeIn ? 'fade-in' : ''}`}>
        {/* Left Side*/}
        <div className="leftside">
          <div className="welcome-content">
            <h2>{isSignUp ? "Join Our Community" : "Welcome back to"}</h2>
            
            <div className="logo-section">
              <div className="logo-circle">
                <img src={ikigaiLogo} alt="Ikigai Logo" />
              </div>
              <h1>Ikigai</h1>
              <p className="tagline">Live your life. Simply.</p>
            </div>
            <p className="bottom-text">
              {isSignUp 
                ? "Create an account to access our restaurant management system" 
                : "Sign in to continue managing your restaurant"}
            </p>
          </div>
        </div>

        {/* Right Side*/}
        <div className="rightside">
          <div className="glass-container1">
            <h3>{isSignUp ? "Create Account" : "Sign In"}</h3>
            <p className="form-subtitle">
              {isSignUp ? "Fill in your details to get started" : "Enter your credentials to continue"}
            </p>

            <div className="login-form">
              {isSignUp && (
                <div className="input-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-wrapper">
                    <FiUser className="input-icon" />
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
              )}

              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                  />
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

              {isSignUp && (
                <div className="input-group">
                  <label htmlFor="confirm-password">Confirm Password</label>
                  <div className="input-wrapper">
                    <FiLock className="input-icon" />
                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirm-password"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
              )}

              {!isSignUp && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <button className="forgot-password">
                    Forgot password?
                  </button>
                </div>
              )}

              <button onClick={handleSubmit} className="submit-btn">
                {isSignUp ? "Create Account" : "Sign In"}
              </button>

              <div className="divider">
                <span>or</span>
              </div>

              <button type="button" className="switch-mode-btn" onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage