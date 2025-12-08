import React from 'react';

const ThemeModal = ({ isDarkTheme, toggleTheme, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Theme Settings</h2>
        <div className="modal-body">
          <p>Choose your preferred theme for VoiceBox:</p>
          
          <div className="theme-options">
            <button 
              className={`theme-option-button ${isDarkTheme ? 'active' : ''}`}
              onClick={() => toggleTheme('dark')}
            >
              🌙 Dark Theme
            </button>
            <button 
              className={`theme-option-button ${!isDarkTheme ? 'active' : ''}`}
              onClick={() => toggleTheme('light')}
            >
              ☀️ Light Theme
            </button>
            <button className="theme-option-button" disabled>
              🎨 Custom Theme (Coming Soon)
            </button>
          </div>

          <p className="theme-note">
            {isDarkTheme 
              ? "You are currently using the Dark Theme. VoiceBox offers a comfortable dark interface for viewing in low-light environments."
              : "You are currently using the Light Theme. VoiceBox offers a clean and bright interface for comfortable viewing."
            }
          </p>
        </div>
        <button onClick={onClose} className="modal-close-button" aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
};

export default ThemeModal;
