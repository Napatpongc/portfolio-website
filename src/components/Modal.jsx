import React, { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, contentHTML }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div id="experience-modal" className="modal" style={{ display: 'flex' }}>
      <div className="modal-content">
        <span className="close-btn" onClick={onClose}>&times;</span>
        <h2 id="modal-title" style={{ marginTop: 0 }}>{title}</h2>
        <div id="modal-body" dangerouslySetInnerHTML={{ __html: contentHTML }} />
        <button className="modal-close-bottom" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Modal;
