import React from 'react';

const IddahDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>
      
      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-clock mr-2"></i>Iddah (Waiting Period) - Muslim Personal Law
        </h1>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Iddah (waiting period) is the right of Allah and is an act of worship. It is obligatory upon every woman who leaves her husband, 
            or whose husband leaves her, whether the cause is Talaq (divorce), annulment of the marriage or the death of the husband.
          </p>
        </div>

        {/* Meaning of Iddah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning of Iddah
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-3">
              Iddah (waiting period) is an Arabic word that is taken from 'adad (number) and ihgā' (counting/calculation). 
              Technically, it is the name given to the period a woman spends waiting and not allowed to remarry after the demise 
              of her husband or a divorce pronounced over her.
            </p>
            
            <div className="quran-reference mt-4">
              <div className="arabic-text text-right mb-3">
                يَأَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ وَأَحْصُوا الْعِدَّةَ
              </div>
              <p className="text-gray-700 italic">
                "Prophet, when you (Muslims) divorce women, divorces them for the commencement of their waiting period 
                and keeps count of the waiting period." (Quran 65:1)
              </p>
            </div>
          </div>
        </section>

        {/* Wisdom Behind Iddah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Wisdom Behind Waiting Period
          </h2>

          <div className="bg-green-50 p-6 rounded-lg">
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>It is the Command of Allah Almighty</li>
              <li>Provides room for reconciliation between spouses</li>
              <li>Determines the state of the womb (pregnancy status)</li>
              <li>Ensures certainty of paternity</li>
            </ul>
          </div>
        </section>

        {/* Types of Iddah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Types of Iddah
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <i className="fas fa-female text-purple-600 text-xl"></i>
              </div>
              <h3 className="font-semibold text-purple-800">Menstrual Periods</h3>
              <p className="text-sm text-gray-600">Based on menstrual cycles</p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <i className="fas fa-moon text-blue-600 text-xl"></i>
              </div>
              <h3 className="font-semibold text-blue-800">Lunar Months</h3>
              <p className="text-sm text-gray-600">Based on calendar months</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <i className="fas fa-baby text-green-600 text-xl"></i>
              </div>
              <h3 className="font-semibold text-green-800">Pregnancy</h3>
              <p className="text-sm text-gray-600">Until delivery</p>
            </div>
          </div>
        </section>

        {/* Iddah for Divorced Women */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Iddah for Divorced Women (مطلقة)
          </h2>

          <div className="bg-yellow-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-yellow-800 mb-3">Duration</h3>
            <p className="text-gray-700 mb-3">
              Waiting period is three menstrual cycles or three purity periods for a divorced woman.
            </p>
            
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ
              </div>
              <p className="text-gray-700 italic">
                "And divorced women should keep themselves in waiting for THREE menstruations..." (Quran 2:228)
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Key Rules</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>This is a period during which the divorced woman remains in her husband's home</li>
              <li>She should not be forced out of her home during this period</li>
              <li>She ought not to go out of her husband's home without permission during Iddah</li>
              <li>The rule applies to valid and irregular marriages, but not void marriages</li>
              <li>The minimum period is considered to be 60 days (or 39 days according to some scholars)</li>
            </ul>
          </div>
        </section>

        {/* Iddah for Khula and Faskh */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Iddah for Khula and Faskh (خلع و فسخ)
          </h2>

          <div className="bg-purple-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-3">
              Muslim jurists have two opinions regarding Khula:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Those who consider Khula as divorce say she has to wait for three menses</li>
              <li>Those who call it Faskh/dissolution say the waiting period is only for one menses</li>
            </ul>
            
            <div className="hadith-container mt-4">
              <p className="text-gray-700 italic">
                The Prophet (peace and blessings of Allah be upon him) commanded her to observe an 'iddah of one menstrual cycle.
              </p>
              <p className="text-sm text-gray-600 mt-2">- Narrated by al-Tirmidhi and Abu Dawood</p>
            </div>
          </div>
        </section>

        {/* Iddah for Widows */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Iddah for Widows (أرملة)
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Duration</h3>
            <p className="text-gray-700 mb-3">
              Waiting period for a widow is four lunar months and ten days (approximately 130 days).
            </p>
            
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                وَالَّذِينَ يُتَوَفَّوْنَ مِنكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا
              </div>
              <p className="text-gray-700 italic">
                "And (as far) those of you who die and leave wives behind, they should keep themselves in waiting for 
                FOUR months and TEN days..." (Quran 2:234)
              </p>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-red-800 mb-3">Rules for Widows During Iddah</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Should not beautify herself in any way or wear ornaments</li>
              <li>Should not wear attractive clothes or bright colors</li>
              <li>All kinds of make-up including henna and kohl are forbidden</li>
              <li>Cannot apply perfume or wear jewellery</li>
              <li>Allowed to wear light perfume when taking a bath after menses</li>
              <li>Should not leave her house except for important reasons</li>
            </ul>
            
            <div className="hadith-container mt-4">
              <p className="text-gray-700 italic">
                "It is not lawful for a woman who believes in God and the last day to observe mourning for one who has died 
                more than three nights, except for the four months and ten days in the case of a husband."
              </p>
              <p className="text-sm text-gray-600 mt-2">- Bukhari and Muslim</p>
            </div>
          </div>
        </section>

        {/* Iddah for Other Women */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. Iddah for Other Categories of Women
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-pink-50 p-4 rounded-lg">
              <h3 className="font-semibold text-pink-800 mb-2">Minor Wife</h3>
              <p className="text-sm text-gray-700">
                If a young girl who had not experienced menses is divorced, her Iddah will be three lunar months.
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800 mb-2">Menopausal Woman</h3>
              <p className="text-sm text-gray-700">
                Waiting period for a woman that can no longer bear children is three lunar months.
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Non-Menstruating Woman</h3>
              <p className="text-sm text-gray-700">
                Wife who does not menstruate at all without being a minor or aged observes Iddah of three months.
              </p>
            </div>
          </div>

          <div className="quran-reference mt-6">
            <div className="arabic-text text-right mb-3">
              وَأُولَاتُ الْأَحْمَالِ أَجَلُهُنَّ أَنْ يَضَعْنَ حَمْلَهُنَّ
            </div>
            <p className="text-gray-700 italic">
              "As for those who are pregnant, their interim ends with delivery..." (Quran 65:4)
            </p>
          </div>
        </section>

        {/* Iddah for Pregnant Women */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Iddah for Pregnant Women (حامل)
          </h2>

          <div className="bg-green-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-3">
              The iddah for a pregnant woman lapses when she delivers her baby or on ending of her pregnancy.
            </p>
            
            <div className="hadith-container mt-4">
              <p className="text-gray-700 italic">
                The Messenger of Allah said: 'It is permissible for you to marry when you gave birth.'
              </p>
              <p className="text-sm text-gray-600 mt-2">- Sahih Bukhari</p>
            </div>
            
            <div className="mt-4 bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">Special Cases</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>If the woman was pregnant and her husband died, delivery completes her Iddah</li>
                <li>If pregnancy is the result of zina, the woman can marry prior to delivery</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Iddah for Un-Touched Women */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. Iddah for Un-Touched Women (غير مدخول بها)
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-3">
              There is no waiting period for an untouched divorced woman (one who was divorced before consummation of marriage).
            </p>
            
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نَكَحْتُمُ الْمُؤْمِنَاتِ ثُمَّ طَلَّقْتُمُوهُنَّ مِن قَبْلِ أَن تَمَسُّوهُنَّ فَمَا لَكُمْ عَلَيْهِنَّ مِنْ عِدَّةٍ تَعْتَدُّونَهَا
              </div>
              <p className="text-gray-700 italic">
                "O believers! If you marry believing women and then divorce them before you touch them, 
                they will have no waiting period for you to count..." (Quran 33:49)
              </p>
            </div>
          </div>
        </section>

        {/* General Principles During Iddah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            10. General Principles During Iddah
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-2">Prohibitions</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Don't marry during Iddah (Quran 2:235)</li>
                <li>Do not expel them from their homes</li>
                <li>They should not leave unless they commit an obvious indecency</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Permissions</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Can go out for essential tasks (groceries, medical treatment)</li>
                <li>Can chat with neighbors to fight boredom and loneliness</li>
                <li>Can take regular walks</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Iddah in Pakistani Law */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            11. Iddah in Pakistani Law
          </h2>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-3">
              Section 7 of the Muslim Family Laws Ordinance, 1961 deals with procedure of Divorce and fixation of 90 days 
              of Iddah period in case of dissolution of Marriage.
            </p>
            
            <div className="bg-red-50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-red-800 mb-2">Federal Shariat Court Ruling</h4>
              <p className="text-gray-700">
                The Federal Shariat Court declared fixation of iddat period in this section is repugnant to the injunctions of Islam.
              </p>
            </div>
            
            <div className="mt-4">
              <h4 className="font-semibold text-gray-800 mb-2">Reasons:</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Fixation of 90 days in all divorce cases curtails the rights of women as given by the Quran</li>
                <li>Different durations of Iddah exist for different situations</li>
                <li>Sometimes there is no iddat period in divorce</li>
                <li>Iddah should commence from the date of pronouncement of Talaq, not from notice delivery</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Summary Table */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            12. Summary of Iddah Periods
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-green-700 mb-3">Widow (أرملة)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">If pregnant</h4>
                  <p className="text-gray-700">Until delivery or termination of pregnancy</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">If not pregnant</h4>
                  <p className="text-gray-700">Four months and ten days</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-green-700 mb-3">Divorced Woman (مطلقة)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">If pregnant</h4>
                  <p className="text-gray-700">Until delivery or termination of pregnancy</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">If not pregnant</h4>
                  <div className="mt-2">
                    <p className="text-gray-700"><strong>Menstruating:</strong> Three periods of purification</p>
                    <p className="text-gray-700"><strong>Non-menstruating:</strong> Three months</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-yellow-800 mb-2">Important Note</h4>
              <p className="text-gray-700">
                A woman that has been divorced after being married, but before the marriage was consummated, has no iddah period.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              Iddah (waiting period) is an important Islamic injunction that serves multiple purposes including determining 
              pregnancy status, allowing time for reconciliation, and honoring the marital bond. The duration and rules vary 
              based on the specific circumstances of separation (divorce, death, etc.) and the woman's physiological condition. 
              Understanding these principles helps Muslims fulfill this religious obligation correctly.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default IddahDetail;