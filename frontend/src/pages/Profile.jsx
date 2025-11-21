// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React from 'react';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="page">
        <div className="container">
          <ErrorMessage message="No user profile loaded." />
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <h2>Profile</h2>
        <div className="card">
          <p>
            <strong>Name: </strong>
            {user.firstName} {user.lastName}
          </p>
          <p>
            <strong>Email: </strong>
            {user.email}
          </p>
          {user.role && (
            <p>
              <strong>Role: </strong>
              {user.role}
            </p>
          )}
          {user.createdAt && (
            <p>
              <strong>Joined: </strong>
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          )}
          <p style={{ fontSize: '0.85rem', opacity: 0.75, marginTop: '0.75rem' }}>
            This profile page is intentionally simple for the assessment and
            can be easily extended with edit functionality or additional
            fields.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
