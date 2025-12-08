import React from 'react';

const ReportProblemModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Report a Problem</h2>
        <div className="modal-body">
          <p>
            At VoiceBox, we value your feedback and want to ensure the best experience possible. 
            If you've encountered any issues or problems while using our suggestion platform, 
            please let us know.
          </p>
          <h3>How to Report:</h3>
          <ul>
            <li>Send an email to: <strong>support@voicebox.com</strong></li>
            <li>Include a detailed description of the problem</li>
            <li>Attach screenshots if possible</li>
            <li>Mention the date and time when the issue occurred</li>
          </ul>
          <p>
            Our support team will review your report and get back to you within 24-48 hours. 
            Thank you for helping us improve VoiceBox!
          </p>
        </div>
        <button onClick={onClose} className="modal-close-button" aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
};

export default ReportProblemModal;
