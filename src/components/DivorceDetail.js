import React from 'react';

const DivorceDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>

      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-gavel mr-2"></i>Divorce (طلاق) - Muslim Personal Law
        </h1>

        {/* Introduction */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Introduction to Dissolution of Marriage
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            In Islam, marriage is not only a contract but also a sacrament. The existence of love and affection between spouses is a main objective of marriage. 
            Therefore, ending the relationship is not liked in Islam. However, if there is no possibility of persistence, the marriage bond can be dissolved 
            through the husband, wife, or the court.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Islamic law grants justice-based rights to men and women for dissolving marriage, depending on the type of separation used.
          </p>
        </section>

        {/* Categories of Dissolution */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Categories of Dissolution of Marriage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">1. Extra Judicial Divorce</h3>
              <p className="text-gray-700">Dissolution initiated outside the court, typically by the husband (Talaq) or wife (Khula) or mutual agreement (Mubarat).</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-xl font-semibold text-green-800 mb-3">2. Judicial Divorce (Faskh)</h3>
              <p className="text-gray-700">Dissolution granted by a court, often when the wife seeks divorce on specific grounds.</p>
            </div>
          </div>
        </section>

        {/* Main Types of Dissolution */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Main Types of Dissolution
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li><strong>Divorce (طلاق):</strong> Granting of Divorce by the Husband.</li>
            <li><strong>Khula (خلع):</strong> Separation by the instance of wife.</li>
            <li><strong>Mubarat (مبارات):</strong> Separation by mutual agreement of the parties.</li>
            <li><strong>Faskh (فسخ):</strong> Dissolution of Marriage through the court.</li>
            <li><strong>Death (موت):</strong> Death of any party - by the act of Allah Almighty.</li>
          </ul>
        </section>

        {/* Divorce (Talaq) */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Divorce (طلاق)
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Talaq is the dissolution of marriage in exercise of absolute power by the husband. It is regarded by Holy Prophet (P.B.U.H) 
            as the most detestable before Allah of all the permitted things.
          </p>
          <div className="quran-reference mb-4">
            <div className="arabic-text text-right mb-3">
              ارً يثَك ارً يْخَ هِيفِ هُ اللَّ لَ عَ جَ وْ اًيْشَ ۟اوهُ رُكِتَ نْ أ ىٰسَ عَ فَ نَّهُ ىْمُتْهُرِكِ نْ إفَ ۚ فِ ورُعْ مَ لْا بِ نَّهُ ورُشِاعَ وْ
            </div>
            <p className="text-gray-700 italic">
              "You should live with them in an honorable manner, even if you dislike them; it is possible that Allah 
              may bring much good to you through that very thing you dislike." (Quran 4:19)
            </p>
          </div>
          <div className="hadith-reference mb-4">
            <p className="text-gray-700 italic mb-2">
              "A believer must not hate a believing woman; if he dislikes one of her characteristics he will be pleased with another."
            </p>
            <p className="text-sm text-gray-600">- Prophet Muhammad (P.B.U.H) (Mishkat al-Masabih)</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            If there is any dispute, Allah recommends solution through arbitration (Quran 4:35). However, if no resolution is possible, 
            divorce is the last resort. Islam gives this authority to man as a Qawwam (Maintainer) who is responsible for dower and maintenance.
          </p>
        </section>

        {/* Divorce in Days of Ignorance & Islamic Reform */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Divorce: Pre-Islamic Practices & Islamic Reform
          </h2>
          <div className="bg-red-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-red-800 mb-3">Pre-Islamic Ignorance</h3>
            <p className="text-gray-700">
              There was no limitation to Talaq in pre-Islamic times. Men would divorce and revert to their wives at will, 
              even before the end of the Iddat (waiting period), causing hardship to women.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Islamic Reform</h3>
            <p className="text-gray-700 mb-3">
              Islam put an end to this unjust practice. It authorized the husband to revert to his wife up to two Talaqs, 
              allowing him to ponder the consequences. After the third Talaq, it becomes Mughallizah (absolutely irrevocable).
            </p>
            <div className="quran-reference">
              <div className="arabic-text text-right mb-3">
                ۚ ن اَ َ ح س ِابِ ٌ س يرِ س س تَ و س َا ف و س ر ُ عس م َ بِ ٌ اَ َ م س ِافَ ۖ ن ِ ت ر َِ م َ قُ اَلطَِ لَا
              </div>
              <p className="text-gray-700 italic">
                "Divorce is to be given two times and then (a woman) must be retained in good manner or released gracefully." (Quran 2:229)
              </p>
            </div>
          </div>
        </section>

        {/* Definition and Forms of Divorce */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Definition and Forms of Divorce
          </h2>
          <div className="definition-box mb-4">
            <h3 className="text-lg font-semibold text-green-700 mb-3">Meaning of Talaq</h3>
            <p className="text-gray-700 mb-3">
              Literally, Talaq means "freeing or undoing the knot." It signifies the dissolution of marriage or the annulment of its legality 
              by the pronouncement of certain words.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
              <li>"Talaq is the exercise of absolute power of pronouncing unilateral divorce on his wife by the husband."</li>
              <li>Section 7 of the Muslim Family Laws Ordinance, 1961 deals with Talaq procedure in Pakistan.</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg mb-4">
            <h3 className="text-xl font-semibold text-yellow-800 mb-3">Forms of Divorce</h3>
            <p className="text-gray-700 mb-3">
              Divorce can be either <strong>oral or written</strong> and would be effective. Witnesses are not necessary under Hanafi law, 
              but Shia law requires two male witnesses for validity.
            </p>
            <p className="text-gray-700">
              <strong>Capacity for Divorce:</strong> Any Muslim husband of sound mind and who has attained puberty/majority may dissolve his marriage.
            </p>
          </div>
        </section>

        {/* Kinds of Talaq */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Kinds of Talaq (طلاق کی اقسام)
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Islamic law permits a husband to pronounce divorce three times in a lifetime. These can be at once or on different occasions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">1. Talaq-e-Sunnat (سنت طلاق)</h3>
              <p className="text-gray-700 mb-3">In accordance with the traditions of Prophet Muhammad (PBUH). Approved form of Talaq.</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li><strong>Ahsan (احسن):</strong> Most approved. Single pronouncement during wife's purity (Tuhr), no intercourse during Iddat. Revocable before Iddat ends.</li>
                <li><strong>Hasan (حسن):</strong> Good form. Three pronouncements in three successive Tuhrs, no intercourse during these periods. Irrevocable on third pronouncement.</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-xl font-semibold text-red-800 mb-3">2. Talaq-e-Bida't (بدعت طلاق)</h3>
              <p className="text-gray-700 mb-3">Not in accordance with Sunnah. Disapproved and sinful form. Also known as Talaq-e-Bain (بائن).</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Three pronouncements in a single Tuhr (e.g., "I divorce you thrice"). Becomes irrevocable immediately.</li>
                <li>Single pronouncement indicating irrevocable intention (e.g., "I divorce you irrevocably").</li>
                <li>Pronouncement during menstrual period or during Tuhr with sexual relation.</li>
                <li><strong>Halala (حلالہ):</strong> Prohibited practice of marrying another man and divorcing him to remarry the first husband after irrevocable Talaq.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Legal Consequences of Effective Divorce */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Legal Consequences of Effective Divorce
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Sexual intercourse becomes unlawful.</li>
            <li>Iddat (waiting period) becomes mandatory for the wife.</li>
            <li>In case of irrevocable Triple Talaq, re-marriage between the same parties becomes impossible until through Halala incidentally.</li>
            <li>Wife has the right to contract another marriage.</li>
            <li>Mutual rights of inheritance cease.</li>
            <li>Right of maintenance for wife comes to an end after Iddah, except during breastfeeding of infant baby for 2 years.</li>
            <li>Dower becomes immediately payable if not paid so far.</li>
          </ul>
        </section>

        {/* Types of Talaq with Respect to Revocation */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Types of Talaq with Respect to Revocation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">1. Revocable Divorce / Talaq-e-Raji' (رجعی طلاق)</h3>
              <p className="text-gray-700 mb-3">
                Husband can reconcile and revoke the Talaq before/during the expiration of the Iddah period (3 menstrual cycles). 
                Allah says: "And their husbands have more right to take them back in this [period] if they want reconciliation." (Quran 2:228)
              </p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-xl font-semibold text-red-800 mb-3">2. Irrevocable Divorce / Talaq-e-Ba'in (بائن طلاق)</h3>
              <p className="text-gray-700 mb-3">
                Talaq becomes irrevocable immediately. This includes Talaq-e-Bida't. 
                Once pronounced, it cannot be revoked, and remarriage requires Halala (which is prohibited if intentional).
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DivorceDetail;

