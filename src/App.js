import React, { useState, useEffect } from 'react';
import './index.css'; // Import the custom CSS
import Header from './components/Header';
import LoginModal from './components/LoginModal';
import Dashboard from './components/Dashboard';
import Topics from './components/Topics';
import ImportantTopics from './components/ImportantTopics';
import Search from './components/Search';
import MarriageDetail from './components/MarriageDetail';
import DivorceDetail from './components/DivorceDetail';
import DowerDetail from './components/DowerDetail';
import MaintenanceDetail from './components/MaintenanceDetail';
import InheritanceDetail from './components/InteritanceDetail';
import IddatDetail from './components/IddatDetail';
import MuslimFamilyLawsOrdinance from './components/MfloDetail';
import SourcesOfIslamDetail from './components/SourcesOfIslamDetail';
import GuardiansWardsAct from './components/GuardianWardDetail';
import WakfDetail from './components/WakfDetail';
import Footer from './components/Footer';

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [selectedTopic, setSelectedTopic] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  const handleLogin = (email, password) => {
    // Dummy login logic
    if (email === 'test@example.com' && password === 'password') {
      setCurrentUser('Test User');
      localStorage.setItem('currentUser', 'Test User');
      setIsLoginModalOpen(false);
    } else {
      alert('Invalid credentials. Try: test@example.com / password');
    }
  };

  const handleSignup = (name, email, university, password) => {
    // Dummy signup logic
    if (name && email && university && password) {
      setCurrentUser(name);
      localStorage.setItem('currentUser', name);
      setIsLoginModalOpen(false);
    } else {
      alert('Please fill all fields');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const showSection = (sectionId) => {
    setActiveSection(sectionId);
    setSelectedTopic(null); // Reset topic selection when changing sections
  };

  const handleTopicSelect = (topicId) => {
    setSelectedTopic(topicId);
  };

  const handleBackToTopics = () => {
    setSelectedTopic(null);
  };

  return (
    <div className="App">
      <Header 
        currentUser={currentUser} 
        onLoginClick={() => setIsLoginModalOpen(true)} 
        onLogoutClick={handleLogout} 
      />

      {/* Main Container */}
      <div className="container mx-auto px-4 py-8">
        {/* Question Navigation */}
        <div className="question-nav">
          <div className="flex justify-center space-x-2 flex-wrap">
            <button onClick={() => showSection('dashboard')} className="btn-primary m-1">
              <i className="fas fa-tachometer-alt mr-2"></i>Preface
            </button>
            <button onClick={() => showSection('topics')} className="btn-primary m-1">
              <i className="fas fa-book mr-2"></i>All Topics
            </button>
            <button onClick={() => showSection('important')} className="btn-primary m-1">
              <i className="fas fa-star mr-2"></i>Most Important
            </button>
            <button onClick={() => showSection('search')} className="btn-primary m-1">
              <i className="fas fa-search mr-2"></i>Search
            </button>
          </div>
        </div>

        {/* Conditional Rendering of Sections */}
        {activeSection === 'dashboard' && <Dashboard />}
        {activeSection === 'topics' && !selectedTopic && <Topics onTopicSelect={handleTopicSelect} />}
        {activeSection === 'topics' && selectedTopic === 'marriage' && <MarriageDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'divorce' && <DivorceDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'dower' && <DowerDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'maintenance' && <MaintenanceDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'inheritance' && <InheritanceDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'iddat' && <IddatDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'sourcesofislam' && <SourcesOfIslamDetail onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'muslimfamilylaw' && <MuslimFamilyLawsOrdinance onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'guardianward' && <GuardiansWardsAct onBack={handleBackToTopics} />}
        {activeSection === 'topics' && selectedTopic === 'wakf' && <WakfDetail onBack={handleBackToTopics} />}
        {activeSection === 'important' && <ImportantTopics />}
        {activeSection === 'search' && <Search />}
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={handleLogin}
        onSignup={handleSignup}
      />

      <Footer />
    </div>
  );
}

export default App;

