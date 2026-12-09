import React, { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import "./LogoutConfirmModal.css";

const LogoutConfirmModal = ({ isOpen, onConfirm, onCancel, label = "Logout" }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="logout-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
      onClick={onCancel}
    >
      <div className="logout-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="logout-modal-close"
          onClick={onCancel}
          aria-label="Close warning"
        >
          <X size={18} />
        </button>

        <div className="logout-modal-icon">
          <AlertTriangle size={28} />
        </div>

        <h3 id="logout-modal-title" className="logout-modal-title">
          Confirm {label}?
        </h3>
        <p className="logout-modal-message">
          Are you sure you want to {label.toLowerCase()} from your account? You will need to sign in again to continue.
        </p>

        <div className="logout-modal-actions">
          <button
            type="button"
            className="logout-modal-btn cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="logout-modal-btn confirm"
            onClick={onConfirm}
          >
            Yes, {label}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmModal;
