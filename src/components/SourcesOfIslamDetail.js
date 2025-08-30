import React, { useState } from 'react';

const SourcesOfIslamDetail = ({ onBack }) => {

  const [activeTab, setActiveTab] = useState('quran');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
        
       <button onClick={onBack} className="btn-primary mb-4">
         <i className="fas fa-arrow-left mr-2"></i>Back to Topics
       </button>
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 text-white text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Islamic Jurisprudence</h1>
          <p className="text-lg opacity-90">Understanding the Primary Sources of Islamic Law</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap border-b border-gray-200">
          <button
            onClick={() => setActiveTab('quran')}
            className={`px-6 py-3 font-medium text-sm md:text-base ${activeTab === 'quran' ? 'bg-green-100 text-green-800 border-b-2 border-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <i className="fas fa-book-quran mr-2"></i>The Quran
          </button>
          <button
            onClick={() => setActiveTab('sunnah')}
            className={`px-6 py-3 font-medium text-sm md:text-base ${activeTab === 'sunnah' ? 'bg-green-100 text-green-800 border-b-2 border-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <i className="fas fa-sun mr-2"></i>The Sunnah
          </button>
          <button
            onClick={() => setActiveTab('ijtihad')}
            className={`px-6 py-3 font-medium text-sm md:text-base ${activeTab === 'ijtihad' ? 'bg-green-100 text-green-800 border-b-2 border-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <i className="fas fa-lightbulb mr-2"></i>Ijtihad & Taqleed
          </button>
        </div>

        {/* Content Container */}
        <div className="p-6">
          {/* Quran Content */}
          {activeTab === 'quran' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
                The Quran (القرآن) - As a Source of Law
              </h2>

              {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            The Quran is the Supreme Law of the state and the Constitution of every Muslim state. It is not just a holy book 
            relating to history, law and science, but a perfect reference for mankind - a universal guidance and complete code of life.
          </p>
        </div>

        {/* Meaning and Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning and Definition of the Holy Quran
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Literal Meaning</h3>
            <p className="text-gray-700 mb-3">
              The term "Quran" is derived from the Arabic word "Qura'a" and is used in two meanings:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>As participle (To Read)</li>
              <li>As an Object (a thing which is read)</li>
            </ul>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Technical Definition</h3>
            <p className="text-gray-700 mb-3">
              According to Imam Al-Bazdawi:
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-green-500">
              <p className="text-gray-700 italic">
                "The Quran is the book revealed to the messenger of Allah, Muhammad (Peace Be Upon Him) as written 
                in the masahif and transmitted to us from him through an authentic continuous narration without doubt."
              </p>
            </div>
          </div>
        </section>

        {/* Brief Introduction */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Brief Introduction to the Holy Quran
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">Revelation Period</h3>
              <p className="text-gray-700">
                Revealed over approximately 23 years (610-632 AD) according to the needs of the people.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-3">
                <li>86 Surahs revealed in Makkah (Makkī)</li>
                <li>28 Surahs revealed in Medina (Madanī)</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">Structure</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>30 divisions (Ajzā or Paras)</li>
                <li>114 chapters (Sūrah)</li>
                <li>Approximately 6,666 verses (Āyāt)</li>
                <li>Legal material contained in about 500 Āyāt</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Justification as Primary Source */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Justification as a Primary Source of Law
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              The entire Muslim ummah agrees that the Holy Quran is the Primary and divine source of law. It is binding on all Muslims, 
              especially on jurists who must recourse to it while discovering any law and on judges while deciding any point of law.
            </p>
            <div className="quran-reference mt-4">
              <div className="arabic-text text-right mb-3">
                إِنِ الْحُكْمُ إِلَّا لِلَّهِ
              </div>
              <p className="text-gray-700 italic">
                "Sovereignty is for none but Allah Almighty alone." (Quran 12:40)
              </p>
            </div>
          </div>
        </section>

        {/* Compilation of Quran */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Compilation of the Quran
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-2">1. During Prophet's Time</h3>
              <p className="text-sm text-gray-700">
                Entire Quran revealed and written on various materials (stones, papers, palm leaves, etc.) and memorized by companions.
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 mb-2">2. Abu Bakr's Era</h3>
              <p className="text-sm text-gray-700">
                Compiled into proper book form under supervision of Zayed bin Thabit after Battle of Yamamah.
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-semibold text-purple-800 mb-2">3. Uthman's Era</h3>
              <p className="text-sm text-gray-700">
                Standardized Quraishi dialect compiled into one book; multiple copies sent to Muslim centers.
              </p>
            </div>
          </div>
        </section>

        {/* Salient Features */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Salient Features of the Quran
          </h2>

          <div className="bg-yellow-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-yellow-800 mb-3">Challenge of the Quran</h3>
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                وَإِن كُنتُمْ فِى رَيْبٍۢ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا۟ بِسُورَةٍۢ مِّن مِّثْلِهِۦ
              </div>
              <p className="text-gray-700 italic">
                "And if you are in doubt about what We have sent down upon Our Servant [Muhammad], 
                then produce a surah the like thereof..." (Quran 2:23)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-green-700 mb-2">Key Features</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Universal</li>
                <li>Comprehensive</li>
                <li>Absolute</li>
                <li>Unconditional</li>
                <li>Dynamic with Future Prediction</li>
                <li>Organic</li>
                <li>Duty of Protection</li>
                <li>Complete Code of Life</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Legal Status and Authority */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Legal Status and Authority
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              The Quran indicates legal rulings (Ahkām) in two grades of legal strength:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Definitive in Transmission and Meaning</h4>
                <p className="text-sm text-gray-700">
                  Verses give only one meaning. No Ijtihad allowed in interpretation.
                  <br/><br/>
                  <span className="font-semibold">Example:</span> "Say; He is Allah, the one" (112:1)
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Definitive in Transmission, Probable in Meaning</h4>
                <p className="text-sm text-gray-700">
                  Verses have more than one meaning. Ijtihad allowed in interpretation.
                  <br/><br/>
                  <span className="font-semibold">Example:</span> "Divorced women shall wait concerning themselves for three quru'" (2:228)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Kinds of Legal Rules */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. Kinds of Legal Rules (Ahkām) in the Quran
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-700 mb-4">
              The Quran contains approximately 500+ verses (about one-thirteenth) that indicate legal rules of Islamic Law:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <i className="fas fa-faith text-red-600 text-2xl mb-2"></i>
                <h4 className="font-semibold text-red-800">Aqā'id (Tenets of Faith)</h4>
                <p className="text-sm text-gray-600 mt-2">Belief in one Allah, day of judgment, etc.</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <i className="fas fa-ethics text-green-600 text-2xl mb-2"></i>
                <h4 className="font-semibold text-green-800">Ethical Principles</h4>
                <p className="text-sm text-gray-600 mt-2">Ethical norms and moral guidance</p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <i className="fas fa-conduct text-blue-600 text-2xl mb-2"></i>
                <h4 className="font-semibold text-blue-800">Rules of Conduct</h4>
                <p className="text-sm text-gray-600 mt-2">Covers entire field of Islamic Jurisprudence</p>
              </div>
            </div>
          </div>
        </section>

        {/* Areas of Law Covered */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Areas of Law Covered in the Quran
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-red-700 mb-3">Criminal Law (Ḥudūd)</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Fornication & Adultery - 100 stripes or stoning</li>
                <li>Theft - Cutting of hand</li>
                <li>Highway Robbery - Crucifixion, cross-amputation or banishment</li>
                <li>False accusation - 100 stripes</li>
                <li>Apostasy - Death penalty</li>
                <li>Wine Drinking - 80 lashes</li>
                <li>Rebellion - Death penalty</li>
                <li>Qisas and Diyat laws</li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-blue-700 mb-3">Other Areas of Law</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Family Law (marriage, dower, inheritance, etc.)</li>
                <li>Law of Evidence</li>
                <li>Law of Contract</li>
                <li>Law of Torts</li>
                <li>Administrative Law</li>
                <li>Constitutional Law</li>
                <li>Fiscal Law (Zakat, Jizyah, Khiraj, etc.)</li>
                <li>Private and Public International Law</li>
                <li>Commercial Law</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Basis of Legislation */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. Basis of Legislation in the Quran
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Removal of Difficulty</h4>
              <p className="text-sm text-gray-700">
                Quran 2:286 - "Allah does not charge a soul except [with that within] its capacity."
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Reduction of Religious Obligation</h4>
              <p className="text-sm text-gray-700">
                Quran 4:23 - Prohibited degrees of marriage
              </p>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">Realization of Public Welfare</h4>
              <p className="text-sm text-gray-700">
                Quran 4:29 - "Do not consume one another's wealth unjustly."
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">Realization of Universal Justice</h4>
              <p className="text-sm text-gray-700">
                Quran 16:90 - "Indeed, Allah orders justice and good conduct."
              </p>
            </div>
          </div>
        </section>

        {/* Legislative Functions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            10. Legislative Functions of the Quran
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="quran-reference mb-4">
              <div className="arabic-text text-right mb-3">
                وَنَزَّلْنَا عَلَيْكَ الْكِتَابَ تِبْيَانًا لِّكُلِّ شَيْءٍ
              </div>
              <p className="text-gray-700 italic">
                "And We have revealed the Book (the Qur'an) as an explanation of everything." (16:89)
              </p>
            </div>
            
            <p className="text-gray-700 mb-4">
              Legal rulings (Ahkām) in the Holy Quran can be derived through:
            </p>
            
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Established fundamental verses</li>
              <li>Sunnah interpreting the verses of Quran</li>
              <li>Ijtihād on the Verses</li>
              <li>Ijmā' of Ummah</li>
              <li>Qiyās on the Verses</li>
            </ul>
          </div>
        </section>

        {/* Position in Pakistan */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            11. Position in Pakistan
          </h2>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-3">Constitution of Pakistan 1973, Article 227</h3>
            <p className="text-gray-700 italic mb-4">
              "All existing laws shall be brought in conformity with the injunctions of Islam as laid down in the 
              holy Quran and Sunnah, and no law shall be enacted which is repugnant to such Injunctions."
            </p>
            
            <p className="text-gray-700">
              The Quran serves as the constitutional law in Islamic jurisprudence, providing all norms and principles for statehood.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              The Holy Quran is the first primary source of Islamic law. All other sources derive their validity from the Quran, 
              which is the direct word of Allah Almighty. It is not only a book of law but a complete guidance for mankind in all 
              aspects of life - spiritual, temporal, individual, and collective.
            </p>
          </div>
        </section>
            </div>
          )}

          {/* Sunnah Content */}
          {activeTab === 'sunnah' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
                The Sunnah (سنة الرسول) - As a Source of Law
              </h2>

               <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            The Sunnah is the second primary source of Islamic law, next to the Quran in authority. It comprises the sayings, 
            actions, and tacit approvals of Prophet Muhammad (PBUH) and serves as an explanation and extension of the Quranic teachings.
          </p>
        </div>

        {/* Meaning of Sunnah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning of Sunnah
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Literal Meaning</h3>
            <p className="text-gray-700">
              In Arabic, Sunnah means "beaten track" or "established course of conduct." Pre-Islamic Arabs used the word 
              for ancient or continuous practice, which could be either good or bad.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Technical Meaning</h3>
            <p className="text-gray-700">
              In Islamic terminology, Sunnah refers to the sayings, actions, and tacit approvals of Prophet Muhammad (PBUH). 
              It is what the Prophet said, did, or approved of during his lifetime.
            </p>
          </div>
        </section>

        {/* Definition of Sunnah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Definition of Sunnah
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">According to Usul al-Fiqh</h3>
              <p className="text-gray-700">
                "What was transmitted from the Messenger of Allah (PBUH) of his words, actions, and tacit approvals."
              </p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">According to Fuqaha</h3>
              <p className="text-gray-700">
                "Recommended act (Mandūb) which is established by the Prophet (PBUH) and is not Fard or Wājib."
              </p>
            </div>
          </div>
        </section>

        {/* Kinds of Sunnah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Kinds of Sunnah
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="font-semibold text-red-800 mb-2">1. Qawli (Verbal)</h3>
              <p className="text-sm text-gray-700">
                Sayings and statements of the Prophet (PBUH) on any subject.
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 mb-2">2. Faili (Actions)</h3>
              <p className="text-sm text-gray-700">
                Actions and practices of the Prophet (PBUH).
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-2">3. Taqriri (Tacit Approval)</h3>
              <p className="text-sm text-gray-700">
                Approval of the Prophet (PBUH) through silence or acceptance of others' actions.
              </p>
            </div>
          </div>
        </section>

        {/* Legal Authority of Sunnah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Legal Authority of Sunnah
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              The Quran itself establishes the authority of the Sunnah as a source of guidance:
            </p>
            
            <div className="quran-reference mb-4">
              <div className="arabic-text text-right mb-3">
                وَمَا يَنطِقُ عَنِ الْهَوَىٰٓ إِنْ هُوَ إِلَّا وَحْىٌ يُوحَىٰ
              </div>
              <p className="text-gray-700 italic">
                "Nor does he speak from [his own] inclination. It is not but a revelation revealed." (Quran 53:3-4)
              </p>
            </div>
            
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                وَمَآ ءَاتَىٰكُمُ ٱلرَّسُولُ فَخُذُوهُ وَمَا نَهَىٰكُمْ عَنْهُ فَٱنتَهُوا۟
              </div>
              <p className="text-gray-700 italic">
                "And whatever the Messenger has given you - take; and what he has forbidden you - refrain from." (Quran 59:7)
              </p>
            </div>
          </div>
        </section>

        {/* Functions of Sunnah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Functions of Sunnah
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">1. Reiterating Quranic Rulings</h4>
              <p className="text-sm text-gray-700">
                Confirming and reinforcing what is already mentioned in the Quran.
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">2. Explaining the Quran</h4>
              <p className="text-sm text-gray-700">
                Clarifying ambiguous verses and detailing general rulings.
              </p>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">3. Specifying General Rulings</h4>
              <p className="text-sm text-gray-700">
                Making specific what is general in the Quran.
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">4. Establishing New Rulings</h4>
              <p className="text-sm text-gray-700">
                Introducing laws not explicitly mentioned in the Quran.
              </p>
            </div>
          </div>
        </section>

        {/* Compilation of Hadith */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Compilation of Hadith
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-red-50 p-4 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">1. During Prophet's Time</h4>
              <p className="text-sm text-gray-700">
                Memorization and limited writing by companions.
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">2. Sahaba Period</h4>
              <p className="text-sm text-gray-700">
                Oral transmission with some written collections.
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">3. Tabi'un Period</h4>
              <p className="text-sm text-gray-700">
                Systematic compilation begins.
              </p>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">4. Classical Compilations</h4>
              <p className="text-sm text-gray-700">
                Six canonical collections (Kutub al-Sittah).
              </p>
            </div>
          </div>
        </section>

        {/* Science of Hadith */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. Science of Hadith
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              Muslim scholars developed a sophisticated science to verify the authenticity of hadith:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-green-700 mb-2">Classification by Authenticity</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                  <li>Sahih (Authentic)</li>
                  <li>Hasan (Good)</li>
                  <li>Da'if (Weak)</li>
                  <li>Mawdu' (Fabricated)</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">Classification by Transmission</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                  <li>Mutawatir (Mass-transmitted)</li>
                  <li>Ahad (Single-chained)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Position in Pakistan */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Position in Pakistan
          </h2>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-3">Constitution of Pakistan 1973, Article 227</h3>
            <p className="text-gray-700 italic">
              "All existing laws shall be brought in conformity with the injunctions of Islam as laid down in the 
              holy Quran and Sunnah, and no law shall be enacted which is repugnant to such Injunctions."
            </p>
            
            <p className="text-gray-700 mt-4">
              The Sunnah, along with the Quran, serves as the supreme law in Pakistan, and no legislation can be 
              enacted contrary to its teachings.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              The Sunnah is an indispensable source of Islamic law that explains, elaborates, and supplements the Quran. 
              It provides practical guidance for implementing Quranic principles in daily life. Without the Sunnah, 
              Muslims would lack the detailed guidance needed to practice their religion properly.
            </p>
          </div>
        </section>
            </div>
          )}

          {/* Ijtihad & Taqleed Content */}
          {activeTab === 'ijtihad' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
                Ijtihad (اجتہاد) and Taqleed (تقلید)
              </h2>

               {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Ijtihad and Taqleed are complementary concepts in Islamic jurisprudence that deal with independent legal reasoning 
            and following established legal opinions. They represent the dynamic and evolving nature of Islamic law while 
            maintaining connection with traditional scholarship.
          </p>
        </div>

        {/* Meaning of Ijtihad */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning of Ijtihad
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Literal Meaning</h3>
            <p className="text-gray-700">
              The word "Ijtihad" is derived from the Arabic root "Jahada" which means "to strive" or "to exert effort." 
              It refers to the maximum effort expended to achieve a particular objective.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Technical Meaning</h3>
            <p className="text-gray-700">
              "The total expenditure of effort by a jurist in order to infer, with a degree of probability, the rules of 
              Shariah from their detailed evidence in the sources."
            </p>
          </div>
        </section>

        {/* Definition of Ijtihad */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Definition of Ijtihad
          </h2>

          <div className="bg-purple-50 p-6 rounded-lg">
            <p className="text-gray-700">
              According to Al-Ghazali: "The expending of effort in seeking the knowledge of the Ahkam (rules) of the Shariah."
              <br/><br/>
              According to Al-Amidi: "The total expenditure of effort in seeking the opinion regarding a Shariah rule 
              such that the mujtahid feels unable to exert further effort."
            </p>
          </div>
        </section>

        {/* Basis of Ijtihad */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Basis of Ijtihad
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              The legitimacy of Ijtihad is derived from the Quran and Sunnah:
            </p>
            
            <div className="quran-reference mb-4">
              <div className="arabic-text text-right mb-3">
                فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ
              </div>
              <p className="text-gray-700 italic">
                "So ask the people of knowledge if you do not know." (Quran 16:43)
              </p>
            </div>
            
            <div className="hadith-reference">
              <p className="text-gray-700 italic mb-2">
                "When a judge exercises Ijtihad and gives a right judgment, he will have two rewards, 
                but if he errs in his judgment, he will still have one reward."
              </p>
              <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH) [Bukhari and Muslim]</p>
            </div>
          </div>
        </section>

        {/* Conditions for a Mujtahid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Conditions for a Mujtahid
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Essential Knowledge Requirements</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Knowledge of Arabic language</li>
                <li>Knowledge of the Quran</li>
                <li>Knowledge of the Sunnah</li>
                <li>Knowledge of consensus (Ijma)</li>
                <li>Knowledge of Qiyas (analogical reasoning)</li>
                <li>Knowledge of the objectives of Shariah</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Personal Qualities</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Piety and righteousness</li>
                <li>Sound intellect and judgment</li>
                <li>Understanding of contemporary issues</li>
                <li>Knowledge of relevant sciences</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Types of Ijtihad */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Types of Ijtihad
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="font-semibold text-red-800 mb-2">1. Absolute Ijtihad</h3>
              <p className="text-sm text-gray-700">
                Complete independence in legal reasoning without following any particular school.
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 mb-2">2. Comparative Ijtihad</h3>
              <p className="text-sm text-gray-700">
                Comparing different schools to derive rulings.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-2">3. Partial Ijtihad</h3>
              <p className="text-sm text-gray-700">
                Ijtihad within the framework of a particular school.
              </p>
            </div>
          </div>
        </section>

        {/* Meaning of Taqleed */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Meaning of Taqleed
          </h2>
          
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-yellow-800 mb-3">Definition</h3>
            <p className="text-gray-700">
              Taqleed means "to follow" or "to imitate." In Islamic legal terminology, it refers to accepting the opinion 
              of a mujtahid in matters of Shariah without knowing the evidence for that opinion.
            </p>
          </div>
        </section>

        {/* Basis of Taqleed */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. Basis of Taqleed
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              The permissibility of Taqleed is based on the Quran and practical necessity:
            </p>
            
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ
              </div>
              <p className="text-gray-700 italic">
                "So ask the people of knowledge if you do not know." (Quran 16:43)
              </p>
            </div>
            
            <p className="text-gray-700 mt-4">
              Since not every Muslim can be a mujtahid, following qualified scholars is a practical necessity for the majority.
            </p>
          </div>
        </section>

        {/* Types of Taqleed */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Types of Taqleed
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">1. Absolute Taqleed</h4>
              <p className="text-sm text-gray-700">
                Following a particular school in all matters without questioning.
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">2. Partial Taqleed</h4>
              <p className="text-sm text-gray-700">
                Following different scholars on different issues based on evidence.
              </p>
            </div>
          </div>
        </section>

        {/* When Taqleed is Permissible */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. When Taqleed is Permissible
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              Taqleed is permissible for:
            </p>
            
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Common people who lack knowledge of Shariah sources</li>
              <li>Students of knowledge who haven't reached the level of Ijtihad</li>
              <li>Scholars who specialize in fields other than Islamic jurisprudence</li>
              <li>In emergency situations where immediate ruling is needed</li>
            </ul>
          </div>
        </section>

        {/* Modern Applications */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            10. Modern Applications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-green-700 mb-2">Collective Ijtihad</h4>
              <p className="text-sm text-gray-700">
                Modern scholars emphasize collective Ijtihad through scholarly councils and institutions to address contemporary issues.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-blue-700 mb-2">New Challenges</h4>
              <p className="text-sm text-gray-700">
                Ijtihad is applied to modern issues like bioethics, financial instruments, and technology-related rulings.
              </p>
            </div>
          </div>
        </section>

        {/* Position in Pakistan */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            11. Position in Pakistan
          </h2>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-3">Federal Shariat Court</h3>
            <p className="text-gray-700">
              The Federal Shariat Court of Pakistan exercises Ijtihad to examine laws for repugnancy to Islam. 
              It employs qualified jurists who use Islamic legal reasoning to evaluate legislation.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              Ijtihad and Taqleed represent the dynamic and practical aspects of Islamic jurisprudence. While Ijtihad allows 
              for continuous adaptation of Islamic law to new circumstances, Taqleed provides stability and continuity by 
              preserving the scholarly tradition. Together, they maintain the relevance of Islamic law while preserving its 
              connection to primary sources.
            </p>
          </div>
        </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-100 p-4 text-center text-gray-600 text-sm">
          <p>Islamic Jurisprudence - Primary Sources of Islamic Law</p>
        </div>
      </div>
    </div>
  );
};

export default SourcesOfIslamDetail;



