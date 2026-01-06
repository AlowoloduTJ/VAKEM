import React, { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import './SessionTimeout.css';

const SessionTimeout = ({ timeoutMinutes = 15, onTimeout }) => {
  const [timeRemaining, setTimeRemaining] = useState(timeoutMinutes * 60);
  const [showWarning, setShowWarning] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    const warningTime = 5 * 60; // 5 minutes before timeout
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          if (onTimeout) {
            onTimeout();
          } else {
            logout();
          }
          return 0;
        }
        
        if (prev <= warningTime && !showWarning) {
          setShowWarning(true);
        }
        
        return prev - 1;
      });
    }, 1000);

    // Reset timer on user activity
    const resetTimer = () => {
      setTimeRemaining(timeoutMinutes * 60);
      setShowWarning(false);
    };

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, resetTimer);
    });

    return () => {
      clearInterval(interval);
      events.forEach(event => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, [timeoutMinutes, showWarning, onTimeout, logout]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleExtend = () => {
    setTimeRemaining(timeoutMinutes * 60);
    setShowWarning(false);
  };

  const handleLogout = () => {
    logout();
    setShowWarning(false);
  };

  return (
    <Modal isOpen={showWarning} onClose={handleExtend} title="Session Timeout Warning" size="small">
      <div className="session-timeout">
        <p>Your session will expire in <strong>{formatTime(timeRemaining)}</strong></p>
        <p className="warning-text">Please save your work to avoid data loss.</p>
        <div className="timeout-actions">
          <button className="btn btn-primary" onClick={handleExtend}>
            Extend Session
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout Now
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default SessionTimeout;
