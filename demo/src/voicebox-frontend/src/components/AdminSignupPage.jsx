import React, { useState } from 'react';

const AdminSignupPage = ({ signupForm, setSignupForm, handleAdminSignup, setCurrentPage }) => {
  const [secretCode, setSecretCode] = useState('');
  const [codeVerified, setCodeVerified] = useState(false);
  const [codeError, setCodeError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // Secret access code (you can change this)
  const SECRET_ACCESS_CODE = "VOICEBOX_ADMIN_2025";

  const validateIdNumber = (idNumber) => {
    // Only numbers and dashes allowed
    const idPattern = /^[0-9-]+$/;
    return idPattern.test(idNumber);
  };

  const validatePassword = (password) => {
    // At least 5 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const hasMinLength = password.length >= 5;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?\":{}|<>]/.test(password);
    
    return {
      isValid: hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
      hasMinLength,
      hasUpperCase,
      hasLowerCase,
      hasNumber,
      hasSpecialChar
    };
  };

  const handleIdNumberChange = (e) => {
    const value = e.target.value;
    setSignupForm({ ...signupForm, idNumber: value });
    
    if (value && !validateIdNumber(value)) {
      setErrors({ ...errors, idNumber: 'ID number can only contain numbers and dashes (-)' });
    } else {
      const newErrors = { ...errors };
      delete newErrors.idNumber;
      setErrors(newErrors);
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setSignupForm({ ...signupForm, password: value });
    
    if (value) {
      const validation = validatePassword(value);
      if (!validation.isValid) {
        const messages = [];
        if (!validation.hasMinLength) messages.push('at least 5 characters');
        if (!validation.hasUpperCase) messages.push('one uppercase letter');
        if (!validation.hasLowerCase) messages.push('one lowercase letter');
        if (!validation.hasNumber) messages.push('one number');
        if (!validation.hasSpecialChar) messages.push('one special character');
        setErrors({ ...errors, password: `Password must contain ${messages.join(', ')}` });
      } else {
        const newErrors = { ...errors };
        delete newErrors.password;
        setErrors(newErrors);
      }
    }
  };

  const verifyCode = () => {
    if (secretCode === SECRET_ACCESS_CODE) {
      setCodeVerified(true);
      setCodeError('');
    } else {
      setCodeError('Invalid access code. Admin registration is restricted.');
      setSecretCode('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (codeVerified) {
      // Final validation before submit
      const newErrors = {};
      
      if (!validateIdNumber(signupForm.idNumber)) {
        newErrors.idNumber = 'ID number can only contain numbers and dashes (-)';
      }
      
      const passwordValidation = validatePassword(signupForm.password);
      if (!passwordValidation.isValid) {
        newErrors.password = 'Password does not meet requirements';
      }
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      
      handleAdminSignup();
    }
  };

  if (!codeVerified) {
    return (
      <div className="auth-page">
        <div className="auth-container admin-auth access-gate">
          <div className="auth-header">
            <h1 className="auth-title">Admin Registration</h1>
            <p className="auth-subtitle">Restricted Access</p>
            <div className="security-warning">
              <span className="warning-icon">⚠️</span>
              <span>Secret code required</span>
            </div>
          </div>

          <div className="access-code-section">
            <div className="code-input-wrapper">
              <label className="form-label access-code-label">Secret Access Code</label>
              <input
                type="password"
                className="form-input access-code-input"
                placeholder="• • • • • • • • • • • • • •"
                value={secretCode}
                onChange={(e) => {
                  setSecretCode(e.target.value);
                  setCodeError('');
                }}
                onKeyPress={(e) => e.key === 'Enter' && verifyCode()}
                autoFocus
              />
              {codeError && <div className="validation-error">{codeError}</div>}
              <button onClick={verifyCode} className="form-button verify-button">
                <span>Verify Access</span>
                <span className="button-arrow">→</span>
              </button>
            </div>
          </div>

          <div className="auth-footer">
            <button 
              onClick={() => setCurrentPage('login')}
              className="footer-link-button"
            >
              ← Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container admin-auth signup-verified">
        <div className="auth-header">
          <h1 className="auth-title">Create Admin Account</h1>
          <p className="auth-subtitle">Administrator Registration</p>
          <div className="access-verified-banner">
            <span className="verified-icon">✓</span>
            <span>Access Verified</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter first name"
                value={signupForm.firstName}
                onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter last name"
                value={signupForm.lastName}
                onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Admin ID Number</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter unique admin ID (e.g., 12345-6789)"
              value={signupForm.idNumber}
              onChange={handleIdNumberChange}
              required
            />
            {errors.idNumber && <div className="validation-error">{errors.idNumber}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder="Create a secure password"
                value={signupForm.password}
                onChange={handlePasswordChange}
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
            {errors.password && <div className="validation-error">{errors.password}</div>}
          </div>

          <button type="submit" className="form-button admin-signup-button">
            <span>Create Admin Account</span>
            <span className="button-arrow">→</span>
          </button>
        </form>

        <div className="auth-footer">
          <button 
            onClick={() => {
              setCodeVerified(false);
              setSecretCode('');
              setCurrentPage('login');
            }}
            className="footer-link-button"
          >
            ← Cancel Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSignupPage;
