import React from 'react';

const MuslimLawQuestions = () => {
  const topics = [
    {
      id: 1,
      title: "Quran as a Source of Islamic Law",
      frequency: 3,
      questions: [
        "Quran Majeed plays a pivotal and fundamental role in Islamic Legislation. Discuss.",
        "Briefly discuss the legislative role and function of Holy Quran."
      ]
    },
    {
      id: 2,
      title: "Sunnah as a Source of Islamic Law",
      frequency: 6,
      questions: [
        "Sunnah plays a two-fold role of interpreting Quran and laying down numerous new principles and legislation. Explain.",
        "Discuss the importance of Sunnah as one of the primary sources of Islamic law and how it impacts the legislative domain of a Muslim state?"
      ]
    },
    {
      id: 3,
      title: "Ijtihad as a Source of Islamic Law",
      frequency: 13,
      questions: [
        "Ijtehad is one of the most efficacious source/technique of Islamic law. Discuss the scope of Ijtehad and the debate on the qualification of scholars who could conduct it?",
        "Ijtehad holds a significant place in Islamic Legislation to respond to the changing needs of the day. Explain and illustrate.",
        "When and how Ijtehad is conducted and what are the qualifications of a Mujtahid?"
      ]
    },
    {
      id: 4,
      title: "Marriage (Nikah) and its Essentials",
      frequency: 17,
      questions: [
        "Discuss various kinds of marriages with respect to their validity under Islamic law? Explain as to how irregular and void marriages are different from valid marriage with examples?",
        "Discuss the concept of irregular marriages along with its various illustrations and consequences? What are the modes in which these marriages are converted into a valid marriage?",
        "Define marriage and its different kinds provided under the Islamic law and their effects thereof.",
        "Marriage (Nikah) is one of the most important institution to eradicate social evils in a Muslim society. Explain its ingredients and essentials."
      ]
    },
    {
      id: 5,
      title: "Divorce (Talaq)",
      frequency: 6,
      questions: [
        "Define Talaaq (Divorce) and discuss its different modes and effects thereof.",
        "Discuss different kinds of talaq and their effects on the respective rights of spouses for reconciliation and remarriage?",
        "Islam discourages separation between husband and wife but still allows Talaaq for obvious reasons. What is Divorce and discuss its different kinds and illustrate."
      ]
    },
    {
      id: 6,
      title: "Muslim Family Laws Ordinance, 1961",
      frequency: 14,
      questions: [
        "What are the salient features of Muslim Family Laws Ordinance, 1961 and how it changed the prevalent laws?",
        "There are certain salient features of Muslim Family Laws Ordinance 1961 and their impact on the law and society at large, kindly explain with your own views.",
        "Explain the salient features of Muslim Family Laws Ordinance 1961 and what sort of distinctive impact it has introduced in the fields of inheritance, registration of marriages, polygamy and talaq?",
        "Muslim scholars have certain objections over the Muslim Family Laws Ordinance, 1961. Kindly have a critical analysis on the issues."
      ]
    },
    {
      id: 7,
      title: "Appointment of Guardian",
      frequency: 17,
      questions: [
        "What is the procedure of appointment of a Guardian of a Minor under the provisions of Guardian & Wards Act, 1980? What are their rights and obligations?",
        "What do you under by the concepts of custody and guardianship? Explain the major considerations for determination of guardianship as developed under Islamic and Pakistani laws?",
        "What are the rights and duties of Guardian and Ward under the relevant provisions of Guardian and Wards Act 1890? Briefly explain the different kinds of Guardians."
      ]
    },
    {
      id: 8,
      title: "Dower",
      frequency: 16,
      questions: [
        "What is Dower? What are the classifications and kinds of Dower? Would it be appropriate to name it as 'consideration' of the marriage contract?",
        "What remedies are available to a wife if Dower is not paid?",
        "What is the importance of Dower in the contract of a marriage? Whether a Marriage conducted without fixing the Dower is valid under Islamic Law?",
        "Dower is one of the fundamental ingredients of Marriage. Define and discuss its kinds, and effects if dower is not fixed at the time of contracting marriage."
      ]
    },
    {
      id: 9,
      title: "Modes of Dissolution of Muslim Marriage",
      frequency: 7,
      questions: [
        "There are different modes and ways to dissolve the bondage of marriage. Please explain and illustrate."
      ]
    },
    
    {
      id: 11,
      title: "Will",
      frequency: 10,
      questions: [
        "Define and discuss will, its ingredients and essentials. Please explain whether a will made beyond 1/3 of the estate is enforceable?",
        "Will is an important instrument to transfer one's property. Discuss the limitations placed upon it under Sunni and Shia laws?"
      ]
    },
    {
      id: 12,
      title: "Waqf",
      frequency: 8,
      questions: [
        "Define Waqf and explain its lawful objects under the Islamic provisions",
        "Wakf is a charitable transaction aimed at achieving religious merits. Discuss the main essentials for establishing a wakf under Islamic law?"
      ]
    },
    {
      id: 13,
      title: "Law of Inheritance",
      frequency: 3,
      questions: [
        "Islam has laid down general principles governing the inheritance and then the whole law is based on those principles. Discuss.",
        "Explain the main categories of legal heirs entitled to inherit under Sunni law of inheritance? And how does the Sunni law regulate them for the determination of shares of different legal heirs?"
      ]
    },
   
  ];

  const getFrequencyClass = (frequency) => {
    if (frequency >= 10) return "high-importance";
    if (frequency >= 5) return "medium-importance";
    return "low-importance";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-emerald-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10 py-8 rounded-xl bg-gradient-to-r from-emerald-800 to-green-900 text-white shadow-lg">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Muslim Personal Law</h1>
          <h2 className="text-xl md:text-2xl opacity-90">Important Questions for Annual Examination 2025</h2>
        </header>

        {/* Introduction */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-10 border-l-4 border-amber-500">
          <h2 className="text-2xl font-bold text-emerald-800 mb-4">Exam Preparation Guide</h2>
          <p className="text-gray-700 mb-3">
            This collection contains the most important questions from past papers of Muslim Personal Law, organized by topic frequency.
            Focus your studies on topics with higher frequency counts as they are more likely to appear in exams.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center">
              <span className="high-importance-badge"></span>
              <span className="ml-2 text-sm">High Frequency (10+ times)</span>
            </div>
            <div className="flex items-center">
              <span className="medium-importance-badge"></span>
              <span className="ml-2 text-sm">Medium Frequency (5-9 times)</span>
            </div>
            <div className="flex items-center">
              <span className="low-importance-badge"></span>
              <span className="ml-2 text-sm">Low Frequency (1-4 times)</span>
            </div>
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map(topic => (
            <div key={topic.id} className="topic-card rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
              <div className={`importance-badge ${getFrequencyClass(topic.frequency)}`}>
                {topic.frequency}
              </div>
              <div className="p-5 bg-white">
                <h3 className="text-lg font-bold text-emerald-800 mb-3">{topic.title}</h3>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-amber-600 mb-2">Past Paper Questions:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    {topic.questions.map((question, index) => (
                      <li key={index} className="text-sm text-gray-700">{question}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-xs text-gray-500 mt-4">
                  Appeared {topic.frequency} time{topic.frequency !== 1 ? 's' : ''} in past papers
                </div>
              </div>
            </div>
          ))}
        </div>

      

      </div>

      <style jsx>{`
        .topic-card {
          position: relative;
          border-top: 4px solid;
          border-image: linear-gradient(to right, #2d5016, #4a7c59) 1;
          transition: all 0.3s ease;
        }
        
        .topic-card:hover {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .importance-badge {
          position: absolute;
          top: -12px;
          right: -12px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 0.9rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .high-importance {
          background: linear-gradient(135deg, #dc2626, #ef4444);
        }
        
        .medium-importance {
          background: linear-gradient(135deg, #d97706, #f59e0b);
        }
        
        .low-importance {
          background: linear-gradient(135deg, #059669, #10b981);
        }
        
        .high-importance-badge, .medium-importance-badge, .low-importance-badge {
          display: inline-block;
          width: 16px;
          height: 16px;
          border-radius: 50%;
        }
        
        .high-importance-badge {
          background: linear-gradient(135deg, #dc2626, #ef4444);
        }
        
        .medium-importance-badge {
          background: linear-gradient(135deg, #d97706, #f59e0b);
        }
        
        .low-importance-badge {
          background: linear-gradient(135deg, #059669, #10b981);
        }
      `}</style>
    </div>
  );
};

export default MuslimLawQuestions;