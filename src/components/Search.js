import React from 'react';

const Search = () => {
  return (
    <div id="search" className="section">
      <h1 className="section-header">
        <i className="fas fa-search mr-2"></i>Search Topics
      </h1>
      <div className="content-section">
        <p className="text-lg text-gray-700 mb-6">Search for specific topics, keywords, or legal terms within the Muslim Personal Law database.</p>
        
        <div className="mb-4">
          <input type="text" id="searchInput" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Enter search term..." />
        </div>
        <button className="btn-primary w-full">
          <i className="fas fa-search mr-2"></i>Search
        </button>
        
        <div id="searchResults" className="mt-6">
          {/* Search results will be displayed here */}
          <p className="text-gray-500">No results yet. Try searching for a topic like 'Marriage' or 'Divorce'.</p>
        </div>
      </div>
    </div>
  );
};

export default Search;

