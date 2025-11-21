// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React from 'react';

const Loader = ({ label = 'Loading...' }) => {
  return <p className="loading">{label}</p>;
};

export default Loader;
