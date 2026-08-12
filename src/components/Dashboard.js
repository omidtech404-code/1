import React from 'react';

function Dashboard({ user, onLogout }) {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>داشبورد</h1>
        <button onClick={onLogout} className="logout-button">
          خروج
        </button>
      </div>
      <div className="dashboard-content">
        <div className="welcome-message">
          <h2>خوش آمدید، {user.username}!</h2>
          <p>شما با موفقیت وارد سیستم شدید.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
