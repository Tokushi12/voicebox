import React from 'react';

const TermsPoliciesModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Terms and Policies</h2>
        <div className="modal-body">
          <h3>VoiceBox Terms of Service</h3>
          <p><strong>Effective Date:</strong> December 2025</p>
          
          <h4>1. About VoiceBox</h4>
          <p>
            VoiceBox is a platform designed to empower students and staff to submit suggestions, 
            feedback, and ideas to improve our community. By using VoiceBox, you agree to these terms.
          </p>

          <h4>2. User Responsibilities</h4>
          <ul>
            <li>Provide accurate and honest information</li>
            <li>Submit constructive and respectful suggestions</li>
            <li>Do not post offensive, harmful, or inappropriate content</li>
            <li>Respect the privacy and rights of other users</li>
          </ul>

          <h4>3. Content Guidelines</h4>
          <p>
            All suggestions submitted through VoiceBox should be relevant, constructive, and aimed 
            at improving our institution. VoiceBox reserves the right to remove any content that 
            violates our community guidelines.
          </p>

          <h4>4. Privacy Policy</h4>
          <p>
            Your personal information is protected. We only use your data to facilitate the 
            suggestion process and improve our services. We do not share your information with 
            third parties without your consent.
          </p>

          <h4>5. Voting System</h4>
          <p>
            Users can upvote or downvote suggestions to show support or concern. Each user can 
            vote only once per suggestion to ensure fairness.
          </p>

          <h4>6. Contact</h4>
          <p>
            For questions about these terms, contact us at: <strong>info@voicebox.com</strong>
          </p>
        </div>
        <button onClick={onClose} className="modal-close-button" aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
};

export default TermsPoliciesModal;
