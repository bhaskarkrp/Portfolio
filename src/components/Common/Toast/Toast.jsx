import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";

import "./Toast.css";

/**
 * Small notification shown at the top of the screen.
 * Replaces Material UI's Snackbar.
 *
 * @param {boolean}  open
 * @param {string}   message
 * @param {Function} onClose
 * @param {number}   duration  auto-hide after this many ms (0 = never)
 */
function Toast({ open, message, onClose, duration = 4000 }) {
  useEffect(() => {
    if (!open || !duration) return undefined;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose, message]);

  if (!open) return null;

  return createPortal(
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__message">{message}</span>
      <button
        type="button"
        className="toast__close"
        onClick={onClose}
        aria-label="Dismiss"
      >
        <IoClose />
      </button>
    </div>,
    document.body
  );
}

export default Toast;
