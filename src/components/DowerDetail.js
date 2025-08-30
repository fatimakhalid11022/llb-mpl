import React from 'react';

const DowerDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>

      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-hand-holding-usd mr-2"></i>Dower (حق مہر) - Islamic Law
        </h1>

        {/* Introduction */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Introduction
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Haq Mahr (Dower) is an obligatory gift and a mark of respect from the husband to his bride at the time of marriage. 
            It is a divine order by Allah Almighty and a mandatory part of Islamic and Pakistani law. It can be either prompt or deferred.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Haq Mahr is considered one of the conditions for the validity of Nikah. If Mahr is not mentioned in the marriage contract, 
            the contract is still valid, and Mahr is presumed to be paid as Mahr-e-Misel (customary dower). Mahr is the sole property of the wife, 
            and non-payment creates a legal remedy for her.
          </p>
        </section>

        {/* Justification / Legality of Dower */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Justification / Legality of Dower
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quranic Evidence */}
            <div className="quran-reference">
              <h3 className="text-xl font-semibold text-green-700 mb-3">In the Light of Quran</h3>
              <div className="arabic-text text-right mb-3">
                وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً
              </div>
              <p className="text-gray-700 italic mb-2">
                "And give the women (on marriage) their dower (mahr) With a good heart." (Quran 4:4)
              </p>
              <div className="arabic-text text-right mb-3">
                فَمَا اسْتَمْتَعْتُم بِهِ مِنْهُنَّ فَآتُوهُنَّ أُجُورَهُنَّ فَرِيضَةً
              </div>
              <p className="text-gray-700 italic">
                "And give the women (on marriage) their dower (mahr) as an obligation." (Quran 4:24)
              </p>
              <p className="text-gray-700 mt-3">
                Mahr is referred to by various names in the Quran, such as <em>al-sadaq</em>, <em>al-nihlah</em>, <em>al-ajr</em>, and <em>al-faridah</em>.
              </p>
            </div>

            {/* Hadith Evidence */}
            <div className="hadith-reference">
              <h3 className="text-xl font-semibold text-green-700 mb-3">In the Light of Sunnah</h3>
              <p className="text-gray-700 italic mb-2">
                "The best of marriage is that which is made easiest."
              </p>
              <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH) (Ibn Hibbaan)</p>
              <p className="text-gray-700 italic mt-3 mb-2">
                "The best of mahr is the simplest (or most affordable)."
              </p>
              <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH)</p>
              <p className="text-gray-700 mt-3">
                The Prophet (PBUH) himself paid Mahr to his wives, and examples of Mahr included gold, iron rings, slippers, and even teaching parts of the Quran.
              </p>
            </div>
          </div>
        </section>

        {/* Meaning of Dower/Mahr */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. The Meaning of Dower/Mahr
          </h2>
          <div className="definition-box mb-4">
            <h3 className="text-lg font-semibold text-green-700 mb-3">Literal Meaning</h3>
            <p className="text-gray-700">
              The Arabic term <strong>Mahr (مہر)</strong> literally means 'price' or 'gift'. It is commonly translated as 'dower', 
              signifying support to the wife by the husband.
            </p>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-yellow-800 mb-3">Definition of Dower</h3>
            <p className="text-gray-700 mb-3">
              Hedaya defines Mahr as "a token of respect given by husband to wife at the time of marriage." 
              Legally, it is the amount of monetary value to be paid by the husband to the wife at the time of marriage, 
              which can be delayed or deferred by mutual agreement.
            </p>
            <p className="text-gray-700 italic">
              <strong>Important Note:</strong> Mahr is not a consideration for the marriage contract, as Islam does not view women as commodities. 
              It is an obligatory gift commanded by Allah Almighty.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Distinction between Mahr and Dower</h3>
            <p className="text-gray-700 mb-3">
              While 'dower' is the closest English translation, Mahr is distinct:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
              <li>Mahr is legally required for all Islamic marriages, unlike optional dower.</li>
              <li>Mahr is specified at the time of marriage (even if deferred), while dower is typically paid upon the husband's death.</li>
            </ul>
          </div>
        </section>

        {/* Objectives of Dower */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Objectives of Dower
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Mahr serves several key purposes in Islamic marriage:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>To impose an obligation on the husband as a mark of respect to the wife.</li>
            <li>To place a check on the husband's power to divorce and polygamy.</li>
            <li>To provide for the subsistence of the wife in the event she is divorced by the husband.</li>
          </ul>
          <p className="text-gray-700 mt-4">
            <strong>Capacity to make a contract for dower:</strong> Parties of sound mind and who have attained puberty can enter into a dower contract. 
            This includes the parties themselves, their agents, or guardians.
          </p>
        </section>

        {/* Dower in Pakistani Law */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Dower in Pakistani Law
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Section 5 of MFLO, 1961 requires marriage registration and allows parties to settle dower terms via Form II (Nikahnama).</li>
            <li>Section 10 of MFLO, 1961 states that if no payment mode is specified, the entire dower amount is payable on demand.</li>
            <li>Nikahnama columns 13-16 record the dower amount and any property given by the husband to the wife.</li>
          </ul>
        </section>

        {/* Kinds of Dower */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Kinds of Dower (اقسام حق مہر)
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dower is the right of the wife and can be paid before, at the time of, or after Nikah. Muslim Jurists divide Dower into two main kinds:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-xl font-semibold text-green-800 mb-3">1. Specified Dower (Mahr-e-Musamma - مسمی مہر)</h3>
              <p className="text-gray-700 mb-3">
                The amount of dower is stated in the marriage contract. It can be settled before, at the time of, or after marriage.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li><strong>Prompt Dower (معجل مہر):</strong> Payable on demand, immediately after marriage.</li>
                <li><strong>Deferred Dower (مؤجل مہر):</strong> Postponed until a specified time or dissolution of marriage (death or divorce).</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">2. Customary Dower (Mahr-e-Misl - مثل مہر)</h3>
              <p className="text-gray-700 mb-3">
                When the dower amount is not fixed in the marriage contract, or if the contract states no dower, the wife is still entitled to a proper dower.
              </p>
              <p className="text-gray-700">
                Determined by the court based on factors like the dower of other females in her family, husband's economic condition, wife's personal qualifications, etc.
              </p>
            </div>
          </div>
          <p className="text-gray-700 mt-4">
            It is permissible to pay dower partly as prompt and partly as deferred.
          </p>
        </section>

        {/* Legal Consequences of Mahr (Non-Payment) */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. Legal Consequences of Mahr (Non-Payment)
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Non-payment of dower is against Quranic injunctions. If dower is not paid, the wife has several legal remedies:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Dower is a debt; husband is liable to pay before consummation. Wife can resist cohabitation until paid.</li>
            <li>Wife can refuse marital obligations until prompt dower is paid.</li>
            <li>Wife can retain husband's property until dower is paid (without gaining title or right to alienate).</li>
            <li>Wife can sue husband (or his heirs after his death) for dower payment.</li>
            <li>Deferred dower is due upon dissolution of marriage (divorce or death).</li>
            <li>Dower is a vested right; wife's heirs can demand it after her death.</li>
            <li>Courts can determine unspecified dower based on financial status, age, cost of living, etc.</li>
            <li>Wife can file a civil suit to recover dower.</li>
            <li>If husband contracts a second marriage without permission, the entire dower (prompt or deferred) becomes immediately payable.</li>
            <li>According to Imams Abu Hanifa, Shafi’i, and Ahmed, Nikah is valid even if Mahr is not agreed upon, but Mahr remains an obligation.</li>
          </ul>
        </section>

        {/* Confirmation of Dower */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Confirmation of Dower
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dower becomes confirmed in three circumstances:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>By consummation of the marriage.</li>
            <li>By a valid seclusion of husband and wife (khalwat-e-sahiha).</li>
            <li>By the dissolution of marriage, either by death or divorce.</li>
          </ul>
        </section>

        {/* Entitlement to Dower */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. Entitlement to Dower
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li><strong>Full Dower:</strong> Entitled upon actual consummation or valid seclusion.</li>
            <li><strong>Half Dower:</strong> If divorce occurs before consummation due to husband's act. (Quran 2:236-237)</li>
            <li><strong>No Dower:</strong> If marriage is dissolved before consummation by a lawful/unlawful act of husband or wife (e.g., option of puberty, apostasy, adultery).</li>
          </ul>
          <p className="text-gray-700 mt-4">
            If a wife waives her Haq Mahr or gifts it to her husband, she is not entitled to it. In Khula, the court may order return of dower, 
            but not if the wife was compelled to seek Khula without fault. If a husband divorces without wife's fault, he cannot demand dower return.
          </p>
        </section>
      </div>
    </div>
  );
};

export default DowerDetail;

