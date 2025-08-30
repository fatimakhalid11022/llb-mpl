import React from 'react';

const Topics = ({ onTopicSelect }) => {
  return (
    <div id="topics" className="section">
      <h1 className="section-header">
        <i className="fas fa-book-open mr-2"></i>All Topics
      </h1>
      <div className="content-section">
        <p className="text-lg text-gray-700 mb-6">Explore all available topics in Muslim Personal Law. Click on a topic to delve deeper into its concepts, relevant verses, hadiths, and case studies.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Topic Card 1 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect('marriage')}>
            <div className="importance-badge high-importance">17</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Marriage (Nikah)</h3>
            <p className="text-gray-600 mb-4">Detailed study of the conditions, types, and dissolution of Muslim marriages.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 2 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("divorce")}>
            <div className="importance-badge medium-importance">10</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Divorce (Talaq)</h3>
            <p className="text-gray-600 mb-4">Understanding the various forms of divorce and their legal implications.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 3 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("inheritance")}>
            <div className="importance-badge low-importance">9</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Inheritance (Mirath)</h3>
            <p className="text-gray-600 mb-4">Principles of succession and distribution of property under Islamic law.</p>
                        <div className="text-green-600 hover:underline font-semibold flex items-center">

              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 4 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("dower")}>
            <div className="importance-badge low-importance">14</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Dower (Mahr)</h3>
            <p className="text-gray-600 mb-4">Understanding the concept of dower and its significance in Islamic marriage.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 5 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("maintenance")}>
            <div className="importance-badge medium-importance">13</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Maintenance (Nafaqa)</h3>
            <p className="text-gray-600 mb-4">Rights and obligations related to financial support for spouses and children.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 6 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("muslimfamilylaw")}>
            <div className="importance-badge low-importance">14</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">MFLO , 1961</h3>
            <p className="text-gray-600 mb-4">Short description on legal aspects of marriage and family.</p>
             <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 7 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("wakf")}>
            <div className="importance-badge high-importance">8</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Wakfs</h3>
            <p className="text-gray-600 mb-4">Creation, management, and dissolution of religious endowments.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 8 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("iddat")}>
            <div className="importance-badge medium-importance">6</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Iddah (Waiting Period) </h3>
            <p className="text-gray-600 mb-4">The right of a widow or divorced women on her later husband.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 9 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("guardianward")}>
            <div className="importance-badge low-importance">17</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Parentage & Guardianship</h3>
            <p className="text-gray-600 mb-4">Establishing paternity and the legal framework for child custody.</p>
            <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>

          {/* Topic Card 10 */}
          <div className="topic-card p-6 relative cursor-pointer" onClick={() => onTopicSelect("sourcesofislam")}>
            <div className="importance-badge high-importance">5,6,13</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Fundamental Sources of Islam</h3>
            <p className="text-gray-600 mb-4">Overview of Quran , Sunnah and Ijtehad as sources of Islamic Law</p>
             <div className="text-green-600 hover:underline font-semibold flex items-center">
              Learn More <i className="fas fa-arrow-right ml-2 text-sm"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topics;

