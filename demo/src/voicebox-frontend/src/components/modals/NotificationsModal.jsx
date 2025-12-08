import React from 'react';

const NotificationsModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Notification Settings</h2>
        <div className="modal-body">
          <p>Manage how VoiceBox notifies you about updates and activity:</p>
          
          <div className="notification-settings">
            <div className="notification-item">
              <label>
                <input type="checkbox" defaultChecked />
                <span>New comments on your suggestions</span>
              </label>
            </div>
            
            <div className="notification-item">
              <label>
                <input type="checkbox" defaultChecked />
                <span>Someone votes on your suggestions</span>
              </label>
            </div>
            
            <div className="notification-item">
              <label>
                <input type="checkbox" defaultChecked />
                <span>Status updates on your submissions</span>
              </label>
            </div>
            
            <div className="notification-item">
              <label>
                <input type="checkbox" />
                <span>Weekly digest of popular suggestions</span>
              </label>
            </div>
            
            <div className="notification-item">
              <label>
                <input type="checkbox" />
                <span>Email notifications</span>
              </label>
            </div>
          </div>

          <p className="notification-note">
            Stay informed about activity on your suggestions and important updates from VoiceBox. 
            You can change these settings anytime.
          </p>
        </div>
        <button onClick={onClose} className="modal-close-button" aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
};

export default NotificationsModal;
