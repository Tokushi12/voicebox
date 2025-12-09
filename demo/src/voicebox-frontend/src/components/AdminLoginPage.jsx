import React, { useState } from 'react';

const AdminLoginPage = ({ loginForm, setLoginForm, handleLogin, setCurrentPage, setShowModal }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <div className="auth-page">
      <div className="auth-container admin-auth">
        <div className="auth-header">
          <h1 className="auth-title">VoiceBox Admin</h1>
          <p className="auth-subtitle">Administrative Portal</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Admin ID</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter admin ID number"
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
                placeholder="Enter password"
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
          
          <button type="submit" className="form-button admin-form-button">
            Sign In to Admin Portal
          </button>
        </form>

        <div className="auth-footer">
          <button 
            onClick={() => setCurrentPage('login')}
            className="footer-link-button"
          >
            ← Back to User Login
          </button>
        </div>
        
        <div className="auth-footer admin-signup-link">
          <p>Need admin access? 
            <button 
              onClick={() => setCurrentPage('adminSignup')}
              className="footer-link-button highlight"
            >
              Register Admin Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
