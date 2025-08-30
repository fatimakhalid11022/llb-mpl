import React from 'react';

const Dashboard = () => {
  return (
    <div id="dashboard" className="section">
      <div className="content-section">

                <p className="text-lg text-gray-700 mb-4">Welcome to your personalized LawExam Prep Pro Dashboard! Here you can track your progress, review important topics, and access quick study tools.</p>

      {/* Preface Section */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-8 shadow-md border-l-4 border-green-600">
        
        <h2 className="text-2xl font-bold text-green-800 mb-4">Preface</h2>
        <p className="text-lg text-gray-700 mb-3">
          This platform is designed for one purpose: to empower your success in Muslim Personal Law.
        </p>
        <p className="text-lg text-gray-700 mb-3">
          We provide law students with a structured, exam-focused resource. Each topic is distilled into clear, comprehensive notes, prioritized by importance to help you study efficiently. Our content integrates key concepts, relevant case laws, and analytical points essential for examination success.
        </p>
        <p className="text-lg text-gray-700 mb-3">
          This is your strategic tool to master the subject. Engage with the material, apply the principles, and approach your exams with confidence.
        </p>
        <p className="text-lg text-gray-700 mb-3">
          Your success is our goal.
        </p>
        <p className="text-lg font-semibold text-green-700 mt-4">
          The Team<br />
          Law Prep
        </p>
      </div>
      </div>

     
    </div>
  );
};

export default Dashboard;
