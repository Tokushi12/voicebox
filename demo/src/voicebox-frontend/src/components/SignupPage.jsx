import React, { useState } from 'react';
import VoiceBoxLogo from './VoiceBoxLogo';

const SignupPage = ({ signupForm, setSignupForm, handleSignup, setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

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
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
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

  const handleSubmit = (e) => {
    e.preventDefault();
    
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
    
    handleSignup();
  };

  return (
    <div className="signup-container">
      <div className="user-auth-container">
        <div className="user-auth-header">
          <div className="user-badge">
            <VoiceBoxLogo size={35} className="logo-white" />
          </div>
          <h1 className="auth-title">Join VoiceBox</h1>
          <p className="auth-subtitle">Start sharing your ideas today</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group form-group-half">
              <label className="form-label">First Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="First name"
                value={signupForm.firstName}
                onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                required
              />
            </div>
            
            <div className="form-group form-group-half">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Last name"
                value={signupForm.lastName}
                onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                required
              />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">User Type</label>
            <select
              className="form-input"
              value={signupForm.userType}
              onChange={(e) => setSignupForm({ ...signupForm, userType: e.target.value })}
              required
            >
              <option value="">Select user type</option>
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
               <option value="Staff">Staff</option>

            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">ID Number</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your ID number (e.g., 12345-6789)"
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
                placeholder="Create a password"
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
          
          <button type="submit" className="form-button user-form-button">
            Create Account
            <span className="button-arrow">→</span>
          </button>
        </form>

        <div className="auth-footer">
          <button 
            onClick={() => setCurrentPage('login')}
            className="footer-link-button"
          >
            ← Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;