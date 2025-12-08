import React from 'react';

const Sidebar = ({ currentUser, setShowModal, handleLogout, openUpdateUserModal, showSidebar }) => {
  return (
    <div className={`sidebar ${showSidebar ? 'active' : ''}`}>
      <div className="sidebar-user-section">
        <h3 className="sidebar-user-name">{currentUser.firstName} {currentUser.lastName}</h3>
        <p className="sidebar-user-info">User Type: {currentUser.userType}</p>
        <p className="sidebar-user-info">ID Number: {currentUser.idNumber}</p>
      </div>
      <div className="sidebar-menu-buttons">
        <button 
          className="sidebar-menu-button"
          onClick={() => setShowModal('reportProblem')}
        >
          Report a Problem
        </button>
        <button 
          className="sidebar-menu-button"
          onClick={() => setShowModal('termsPolicies')}
        >
          Terms and Policies
        </button>
        <button 
          className="sidebar-menu-button"
          onClick={() => setShowModal('language')}
        >
          Language
        </button>
        <button 
          className="sidebar-menu-button"
          onClick={() => setShowModal('theme')}
        >
          Theme
        </button>
        <button 
          className="sidebar-menu-button"
          onClick={() => setShowModal('notifications')}
        >
          Notifications
        </button>
      </div>
      <div className="sidebar-action-buttons">
        <button
          onClick={() => setShowModal('changePassword')}
          className="sidebar-action-button"
        >
          CHANGE PASSWORD
        </button>
        <button
          onClick={openUpdateUserModal}
          className="sidebar-action-button"
        >
          UPDATE USER INFORMATION
        </button>
        <button
          onClick={handleLogout}
          className="sidebar-logout-button"
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
};

export default Sidebar;