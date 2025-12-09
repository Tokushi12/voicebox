import React, { useState } from 'react';
import VoiceBoxLogo from './VoiceBoxLogo';

const LoginPage = ({ loginForm, setLoginForm, handleLogin, setCurrentPage, setShowModal }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <div className="login-container">
      <div className="user-auth-container">
        <div className="user-auth-header">
          <div className="user-badge">
            <VoiceBoxLogo size={35} className="logo-white" />
          </div>
          <h1 className="auth-title">Welcome to VoiceBox</h1>
          <p className="auth-subtitle">Share your ideas and suggestions</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">ID Number</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your ID number"
              value={loginForm.idNumber}
              onChange={(e) => setLoginForm({ ...loginForm, idNumber: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder="Enter your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <button 
              type="button"
              className="forgot-password-link"
              onClick={() => setShowModal('forgotPassword')}
            >
              Forgot password?
            </button>
          </div>
          
          <button type="submit" className="form-button user-form-button">
            Sign In
            <span className="button-arrow">→</span>
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account?
            <button 
              onClick={() => setCurrentPage('signup')}
              className="footer-link-button highlight"
            >
              Create Account
            </button>
          </p>
        </div>
        
        <div className="auth-divider">or</div>
        
        <div className="auth-footer">
          <button 
            onClick={() => setCurrentPage('adminLogin')}
            className="footer-link-button admin-access"
          >
            Admin Access
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;