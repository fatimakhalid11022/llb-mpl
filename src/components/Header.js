import React from 'react';

const Header = ({ currentUser, onLoginClick, onLogoutClick }) => {
  return (
    <nav className="nav-header text-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <i className="fas fa-mosque text-2xl text-yellow-300"></i>
            <h1 className="text-2xl font-bold">LawExam Prep Pro</h1>
            <span className="text-yellow-300 text-sm">Muslim Personal Law Portal</span>
          </div>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <span id="userWelcome">Welcome, <span id="currentUser">{currentUser}</span></span>
            ) : (
              <button id="loginBtn" className="btn-primary" onClick={onLoginClick}>
                <i className="fas fa-sign-in-alt mr-2"></i>Login
              </button>
            )}
            {currentUser && (
              <button id="logoutBtn" className="btn-primary" onClick={onLogoutClick}>
                <i className="fas fa-sign-out-alt mr-2"></i>Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;

