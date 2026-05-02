import { useState } from 'react';

export default function Alert({ type = 'info', children, dismissible = true, onDismiss }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️',
  };

  const handleDismiss = () => {
    setVisible(false);
    onDismiss?.();
  };

  return (
    <div className={`alert alert-${type}`} role="alert">
      <span>{icons[type]}</span>
      <span style={{ flex: 1 }}>{children}</span>
      {dismissible && (
        <button
          onClick={handleDismiss}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', lineHeight: 1, opacity: 0.7 }}
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}
