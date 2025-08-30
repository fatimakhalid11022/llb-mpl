import React, { useState } from 'react';

const LoginModal = ({ isOpen, onClose, onLogin, onSignup }) => {
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupUniversity, setSignupUniversity] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const handleLoginSubmit = () => {
    onLogin(loginEmail, loginPassword);
  };

  const handleSignupSubmit = () => {
    onSignup(signupName, signupEmail, signupUniversity, signupPassword);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="login-form p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-center mb-6 text-green-800">
          <i className="fas fa-user-graduate mr-2"></i>Student Portal
        </h2>
        {!showSignupForm ? (
          <div id="loginForm">
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input 
                type="email" 
                id="loginEmail" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                placeholder="Enter your email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
              <input 
                type="password" 
                id="loginPassword" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between mb-4">
              <button className="btn-primary w-full" onClick={handleLoginSubmit}>
                <i className="fas fa-sign-in-alt mr-2"></i>Login
              </button>
            </div>
            <p className="text-center text-sm text-gray-600">
              Don't have an account? 
              <a href="#" className="text-green-600 hover:underline" onClick={() => setShowSignupForm(true)}>Sign up</a>
            </p>
          </div>
        ) : (
          <div id="signupForm">
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
              <input 
                type="text" 
                id="signupName" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                placeholder="Enter your full name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input 
                type="email" 
                id="signupEmail" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                placeholder="Enter your email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">University/Institution</label>
              <input 
                type="text" 
                id="signupUniversity" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                placeholder="Enter your institution"
                value={signupUniversity}
                onChange={(e) => setSignupUniversity(e.target.value)}
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
              <input 
                type="password" 
                id="signupPassword" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                placeholder="Create a password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between mb-4">
              <button className="btn-primary w-full" onClick={handleSignupSubmit}>
                <i className="fas fa-user-plus mr-2"></i>Sign Up
              </button>
            </div>
            <p className="text-center text-sm text-gray-600">
              Already have an account? 
              <a href="#" className="text-green-600 hover:underline" onClick={() => setShowSignupForm(false)}>Login</a>
            </p>
          </div>
        )}
        <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-700" onClick={onClose}>
          <i className="fas fa-times text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default LoginModal;

