import React, { useState } from 'react';

const ForgotPasswordModal = ({ resetForm, setResetForm, handleResetPassword, onClose, isAdmin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateIdNumber = (idNumber) => {
    const idPattern = /^[0-9-]+$/;
    return idPattern.test(idNumber);
  };

  const validatePassword = (password) => {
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
    setResetForm({...resetForm, idNumber: value});
    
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
    setResetForm({...resetForm, password: value});
    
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

  return (
    <div className="modal-overlay">
      <div className="modal-content update-user-modal-content">
        <h2 className="modal-title">Reset Password</h2>
        <p className="modal-subtitle">Enter your ID number and new password</p>
        <div className="modal-form-container">
          <div className="modal-form-group">
            <label className="modal-label">ID Number</label>
            <input
              type="text"
              placeholder="Enter your ID number (e.g., 12345-6789)"
              className="modal-input"
              value={resetForm.idNumber}
              onChange={handleIdNumberChange}
            />
            {errors.idNumber && <div className="validation-error">{errors.idNumber}</div>}
          </div>
          <div className="modal-form-group">
            <label className="modal-label">New Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                className="modal-input"
                value={resetForm.password}
                onChange={handlePasswordChange}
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
          <div className="modal-form-group-last">
            <label className="modal-label">Confirm Password</label>
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-type new password"
                className="modal-input"
                value={resetForm.confirmPassword}
                onChange={(e) => setResetForm({...resetForm, confirmPassword: e.target.value})}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <div className="modal-form-buttons">
            <button
              onClick={handleResetPassword}
              className="modal-form-button modal-form-button-primary"
            >
              RESET PASSWORD
            </button>
            <button
              onClick={onClose}
              className="modal-form-button modal-form-button-cancel"
            >
              CANCEL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
