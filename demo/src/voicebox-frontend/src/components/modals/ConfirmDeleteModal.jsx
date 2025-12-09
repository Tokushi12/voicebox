import React from 'react';

const ConfirmDeleteModal = ({ onConfirm, onCancel, suggestionTitle }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content confirm-delete-modal">
        <div className="confirm-delete-icon">⚠️</div>
        <h2 className="modal-title">Delete Suggestion?</h2>
        <p className="confirm-delete-message">
          Are you sure you want to delete this suggestion?
          {suggestionTitle && (
            <span className="confirm-delete-title">"{suggestionTitle}"</span>
          )}
        </p>
        <p className="confirm-delete-warning">
          This action cannot be undone.
        </p>
        <div className="modal-form-buttons">
          <button
            onClick={onConfirm}
            className="modal-form-button modal-form-button-delete"
          >
            DELETE
          </button>
          <button
            onClick={onCancel}
            className="modal-form-button modal-form-button-cancel"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
