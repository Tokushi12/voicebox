import React from 'react';

const LanguageModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Language Settings</h2>
        <div className="modal-body">
          <p>Select your preferred language for VoiceBox:</p>
          
          <div className="language-options">
            <button className="language-option-button active">
              🇺🇸 English
            </button>
            <button className="language-option-button" disabled>
              🇵🇭 Filipino (Coming Soon)
            </button>
            <button className="language-option-button" disabled>
              🇪🇸 Spanish (Coming Soon)
            </button>
            <button className="language-option-button" disabled>
              🇯🇵 Japanese (Coming Soon)
            </button>
          </div>

          <p className="language-note">
            Currently, VoiceBox is available in English. We're working on adding more languages 
            to make our platform accessible to everyone. Stay tuned!
          </p>
        </div>
        <button onClick={onClose} className="modal-close-button" aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
};

export default LanguageModal;
