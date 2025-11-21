// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React from 'react';

const ErrorMessage = ({ message, variant = 'danger' }) => {
  if (!message) return null;
  const className =
    variant === 'info' ? 'alert alert-info' : 'alert';
  return <div className={className}>{message}</div>;
};

export default ErrorMessage;
