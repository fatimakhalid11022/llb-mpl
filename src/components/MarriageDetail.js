import React from 'react';

const MarriageDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>
      
      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-heart mr-2"></i>Marriage (نکاح) - Muslim Personal Law
        </h1>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Marriage in Islam is not merely a civil contract but a sacred bond that serves as the foundation of Islamic society. 
            It is a comprehensive system that encompasses spiritual, emotional, legal, and social dimensions of human relationships.
          </p>
        </div>

        {/* Background of Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Background of Marriage
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Pre-Islamic Arabia</h3>
            <p className="text-gray-700 mb-3">
              In Pre-Islamic Arabia, various marriage practices existed including:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Marriage by agreement</li>
              <li>Marriage by capture</li>
              <li>Marriage by purchase</li>
              <li>Marriage by inheritance</li>
              <li>"Mut'a" or temporary marriage</li>
            </ul>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Reforms after Islam</h3>
            <p className="text-gray-700">
              Prophet Muhammad (PBUH) reformed these practices, establishing strict rules for "marriage by agreement" 
              and "marriage by capture," while forbidding "marriage by purchase," "marriage by inheritance," and temporary marriage. 
              Under Shia Law, temporary marriage remains permissible.
            </p>
          </div>
        </section>

        {/* Importance of Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Importance of Marriage in Islam
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quranic Evidence */}
            <div className="quran-reference">
              <h3 className="text-xl font-semibold text-green-700 mb-3">In the Light of Quran</h3>
              <div className="arabic-text text-right mb-3">
                وَأَنكِحُوا الْأَيَامَىٰ مِنكُمْ وَالصَّالِحِينَ مِنْ عِبَادِكُمْ وَإِمَائِكُمْ ۚ إِن يَكُونُوا فُقَرَاءَ يُغْنِهِمُ اللَّهُ مِن فَضْلِهِ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ
              </div>
              <p className="text-gray-700 italic">
                "Marry the single people from among you and the righteous men and women. If you are poor, 
                Allah will make you rich through His favour; and Allah is Bountiful, All-Knowing." (Surah 24, Verse 32)
              </p>
            </div>

            {/* Hadith Evidence */}
            <div className="hadith-reference">
              <h3 className="text-xl font-semibold text-green-700 mb-3">In the Light of Sunnah</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 italic mb-2">
                  "Marriage is my tradition and whosoever keeps away from my tradition is not amongst my people."
                </p>
                <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH)</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg mt-3">
                <p className="text-gray-700 italic mb-2">
                  "The Best Of You Are Those Who Are Best To Their Women, and I am the best of you towards my wives."
                </p>
                <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives of Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Objectives of Marriage (Nikah)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="example-box">
              <h3 className="text-lg font-semibold text-green-700 mb-3">Primary Objectives</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Procreation of children and preservation of human race</li>
                <li>Protection of morals through legitimate satisfaction of biological urges</li>
                <li>Establishment of sound emotional and spiritual companionship</li>
                <li>Distribution of wealth on justice</li>
              </ul>
            </div>

            <div className="example-box">
              <h3 className="text-lg font-semibold text-green-700 mb-3">Court-Declared Objects (2004 YLR 482)</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Preservation of human race</li>
                <li>To establish the paternity of child</li>
                <li>Promotion of love, union and mutual respect</li>
                <li>Legalization of intercourse</li>
                <li>Promotion of harmonious family life</li>
              </ul>
            </div>
          </div>

          <div className="quran-reference mt-6">
            <div className="arabic-text text-right mb-3">
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
            </div>
            <p className="text-gray-700 italic">
              "And (one) of His signs is that He created for you, of yourselves, spouses so that you may console yourselves 
              with them (and find rest and tranquility in them). He has set between you love and mercy." (30:21)
            </p>
          </div>
        </section>

        {/* Definition of Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Meaning and Definition of Marriage
          </h2>

          <div className="definition-box">
            <h3 className="text-lg font-semibold text-green-700 mb-3">Literal Meaning</h3>
            <p className="text-gray-700 mb-3">
              The word <strong>Nikah (نکاح)</strong> literally means "to collect things and bind together" or 
              "union of the sexes." It refers to cohabitation and the absorbing of one thing into another.
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg mb-4">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">Legal Definition</h3>
            <p className="text-gray-700">
              Marriage is a <strong>socio-religious contract</strong> between a man and woman for the purposes of 
              legalizing sexual intercourse and legitimate procreation of children. It is an agreement that creates 
              rights and obligations between spouses.
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800 mb-3">Quranic Perspective</h3>
            <p className="text-gray-700">
              The Quran describes marriage as a <strong>"firm covenant" (mithaq ghaliz)</strong> and calls it 
              <strong>"Hisn" (حصن)</strong> meaning a fortress or castle - protection against illegal sexual relations.
            </p>
          </div>
        </section>

        {/* Classes of Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Classes of Marriage (مراتب نکاح)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="font-semibold text-red-800 mb-2">1. Compulsory (Fard)</h3>
              <p className="text-sm text-gray-700">
                When a person has all necessary resources and is certain that remaining unmarried will lead to major sin.
              </p>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-semibold text-orange-800 mb-2">2. Obligatory (Wajib)</h3>
              <p className="text-sm text-gray-700">
                When there's probability (not certainty) that remaining unmarried may lead to sin.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-2">3. Sunnah</h3>
              <p className="text-sm text-gray-700">
                When all requirements are available with no probability of injustice or sin.
              </p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
              <h3 className="font-semibold text-yellow-800 mb-2">4. Disliked (Makruh)</h3>
              <p className="text-sm text-gray-700">
                When there's probability of injustice to wife or committing sin after marriage.
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-500">
              <h3 className="font-semibold text-gray-800 mb-2">5. Unlawful (Haram)</h3>
              <p className="text-sm text-gray-700">
                When necessary requirements don't exist or certainty of committing major sin after marriage.
              </p>
            </div>
          </div>
        </section>

        {/* Capacity for Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Capacity for Marriage (اہلیت نکاح)
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">General Requirements</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <i className="fas fa-user-check text-blue-600 text-xl"></i>
                </div>
                <h4 className="font-semibold text-blue-800">Sound Mind</h4>
                <p className="text-sm text-gray-600">Muslim of sound mental capacity</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <i className="fas fa-calendar-alt text-blue-600 text-xl"></i>
                </div>
                <h4 className="font-semibold text-blue-800">Puberty</h4>
                <p className="text-sm text-gray-600">Attained puberty (approx. 15 years)</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <i className="fas fa-handshake text-blue-600 text-xl"></i>
                </div>
                <h4 className="font-semibold text-blue-800">Free Consent</h4>
                <p className="text-sm text-gray-600">Absence of coercion or fraud</p>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">Option of Puberty (خیار البلوغ)</h3>
            <p className="text-gray-700">
              A minor married by guardian has the right to ratify or revoke the marriage upon reaching puberty. 
              Under the Dissolution of Muslim Marriages Act 1939, a girl married before 16 can repudiate the marriage before age 18.
            </p>
          </div>
        </section>

        {/* Marriage Age */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. Marriage Age
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-3">Shariah Perspective</h3>
              <p className="text-gray-700 mb-3">
                Traditional Muslim jurists consider puberty as the age of marriage. According to Fatawa Alamgiri:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Males: Minimum 12 years</li>
                <li>Females: Minimum 9 years</li>
                <li>If signs don't appear: 15 years for both</li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-red-800 mb-3">Pakistani Law</h3>
              <p className="text-gray-700 mb-3">
                The Child Marriage Restraint Act, 1929 sets legal ages:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Girls: 16 years</li>
                <li>Boys: 18 years</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                <strong>Note:</strong> Child marriages are valid under Shariah but guardians can be punished under Pakistani law.
              </p>
            </div>
          </div>
        </section>

        {/* Essential Elements */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Essential Elements of Marriage (ارکان نکاح)
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Different Schools of Thought</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Hanafi School</h4>
                <p className="text-sm text-gray-700">Only <strong>Wording (صیغہ)</strong> - Offer + Acceptance</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Maliki School</h4>
                <p className="text-sm text-gray-700">Wording, Male, Female, Guardian, and Dower</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">Shafi School</h4>
                <p className="text-sm text-gray-700">Wording, Male, Female, Guardian, and Two Witnesses</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">Wording (صیغہ) - The Core Element</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">Offer (Ijab)</h4>
                <p className="text-sm text-gray-700">
                  Expression by the guardian of the bride or his representative. 
                  Example: "I marry my daughter B for a dower of Rs.1 lac with C"
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">Acceptance (Qubul)</h4>
                <p className="text-sm text-gray-700">
                  Response by the groom or his representative. 
                  Example: "I accept this marriage"
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equality in Marriage */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. Equality (al-Kafa'at کفو) Among Spouses
          </h2>

          <p className="text-gray-700 mb-4">
            Hanafi jurists prefer equality in certain matters to ensure perpetual relations with love and affection:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <i className="fas fa-family text-purple-600 text-2xl mb-2"></i>
              <h4 className="font-semibold text-purple-800">Descent (Nasab)</h4>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <i className="fas fa-pray text-green-600 text-2xl mb-2"></i>
              <h4 className="font-semibold text-green-800">Faith & Piety</h4>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <i className="fas fa-users text-blue-600 text-2xl mb-2"></i>
              <h4 className="font-semibold text-blue-800">Social Status</h4>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg text-center">
              <i className="fas fa-coins text-yellow-600 text-2xl mb-2"></i>
              <h4 className="font-semibold text-yellow-800">Wealth</h4>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg text-center">
              <i className="fas fa-heartbeat text-red-600 text-2xl mb-2"></i>
              <h4 className="font-semibold text-red-800">Health</h4>
            </div>
          </div>

          <div className="mt-4 bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> Most scholars agree that marriage is valid even without complete equality, 
              though it is preferred for harmonious relationships.
            </p>
          </div>
        </section>

        {/* Constitutional Protection */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            10. Constitutional Protection
          </h2>

          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
            <h3 className="text-lg font-semibold text-green-800 mb-3">Constitution of Pakistan 1973, Article 35</h3>
            <p className="text-gray-700 italic">
              "The State shall protect the marriage, the family, the mother and the child."
            </p>
          </div>
        </section>

        {/* Engagement */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            11. Engagement (خطبہ)
          </h2>

          <div className="bg-pink-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              Engagement is a promise of marriage between a man and woman. It serves as a preliminary to the marriage contract 
              but is not the marriage itself. It is recommended in Shariah.
            </p>
            
            <div className="hadith-container">
              <p className="text-gray-700 italic">
                "When any one of you makes an engagement, if it is possible for him, he should see such woman 
                to know what incites him to marry her."
              </p>
              <p className="text-sm text-gray-600 mt-2">- Prophet Muhammad (PBUH) [Tirmazi]</p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              Marriage in Islam is a comprehensive institution that goes beyond a mere legal contract. It is a sacred bond 
              that encompasses spiritual, emotional, social, and legal dimensions, designed to create a harmonious family 
              structure that serves as the foundation of Islamic society. Understanding these principles helps Muslims 
              approach marriage with the proper knowledge, respect, and commitment it deserves.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MarriageDetail;

