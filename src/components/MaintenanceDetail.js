import React from 'react';

const MaintenanceDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>

      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-hand-holding-heart mr-2"></i>Maintenance (نفقہ) - Islamic Law
        </h1>

        {/* Introduction */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Introduction
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            The basis for the liability of maintenance is marriage. Maintenance includes all the basic necessities of life 
            required for sustenance. As a father, he is under legal, moral, and religious obligation to maintain his children 
            till the age specified by Shariah. The wife is entitled to maintenance from her husband even if she has means to 
            maintain herself or her husband is without means.
          </p>
        </section>

        {/* Meaning of Maintenance/Alimony under Shariah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning of Maintenance/Alimony under Shariah
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Generally, maintenance is payable to wife and children. It is an obligation imposed on the husband through a 
            marriage agreement. Under Muslim law, the term “maintenance” is called “نفقہ” (nafaqa) and it comprehends 
            food, raiment, and lodging (طعام-سکن-کسوة). Another synonym term is Infāq (إنفاق) meaning "spending, disbursement."
          </p>
          <p className="text-gray-700 leading-relaxed">
            At present, maintenance refers to the weekly or monthly payments ordered by a Court. The implied meaning here 
            is the money given by the husband to maintain his wife and children.
          </p>
        </section>

        {/* Legality / Justification of Maintenance from Quran and Sunnah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Legality / Justification of Maintenance
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quranic Evidence */}
            <div className="quran-reference">
              <h3 className="text-xl font-semibold text-green-700 mb-3">In the Light of Quran</h3>
              <div className="arabic-text text-right mb-3">
                لِيُنفِقْ ذُو سَعَةٍ مِّن سَعَتِهِ ۖ وَمَن قُدِرَ عَلَيْهِ رِزْقُهُ فَلْيُنفِقْ مِمَّا آتَاهُ اللَّهُ
              </div>
              <p className="text-gray-700 italic mb-2">
                "Let the men of means spend according to his means, and the men whose resources are limited, 
                let him spend according to what God has given him." (Quran 65:7)
              </p>
              <div className="arabic-text text-right mb-3">
                وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ
              </div>
              <p className="text-gray-700 italic mb-2">
                "The child’s father will provide reasonable maintenance and clothing for the mother ˹during that period˺." (Quran 2:233)
              </p>
              <div className="arabic-text text-right mb-3">
                الرِّجَالُ قَوَّامُونَ عَلَى النِّسَاءِ بِمَا فَضَّلَ اللَّهُ بَعْضَهُمْ عَلَىٰ بَعْضٍ وَبِمَا أَنفَقُوا مِنْ أَمْوَالِهِمْ
              </div>
              <p className="text-gray-700 italic">
                "Men are the protectors and maintainers of women because Allah has made one of them excel 
                over the other, and because they spend out of their possessions (to support them)." (Quran 4:34)
              </p>
            </div>

            {/* Hadith Evidence */}
            <div className="hadith-reference">
              <h3 className="text-xl font-semibold text-green-700 mb-3">In the Light of Sunnah</h3>
              <p className="text-gray-700 italic mb-2">
                "Spend money on yourself first, and then on those whom you have to look after."
              </p>
              <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH) (Abu Dawood)</p>
              <p className="text-gray-700 italic mt-3 mb-2">
                "It is enough sin for a person to hold back the due of one whose provision is in his hand."
              </p>
              <p className="text-sm text-gray-600">- Prophet Muhammad (PBUH) (Muslim)</p>
              <p className="text-gray-700 mt-3">
                The Prophet (PBUH) emphasized the husband's responsibility to provide for his wife and children, 
                stating that spending on family is a deed of charity.
              </p>
            </div>
          </div>
        </section>

        {/* Types of Nafaqa in Shariah */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Types of Nafaqa in Shariah
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            In Shariah, Nafaqa is generally divided into five types:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Nafaqa for the person himself</li>
            <li>Nafaqa for wife</li>
            <li>Nafaqa for children</li>
            <li>Nafaqa for parents</li>
            <li>Nafaqa for relatives</li>
          </ul>
        </section>

        {/* Remedies for Wife & Children */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Remedies for Wife & Children
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Under Section 9 of the Muslim Family Laws Ordinance, 1961:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Wife may file a suit in the family court for maintenance.</li>
            <li>Wife can also submit an application in the office of the chairman of the union council.</li>
          </ul>
          <p className="text-gray-700 mt-4">
            <strong>Case Law:</strong> Abdul Satar vs. Anwar Begum, 1992 PLD 506 - held that a wife is entitled to maintenance 
            if she had not refused to live with him without any sufficient reasons.
          </p>
        </section>

        {/* When Wife is Not Entitled for Maintenance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. When Wife is Not Entitled for Maintenance
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            In the following cases, the wife is not entitled to maintenance:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>If she becomes disobedient (nashizah) by quitting her husband's house or preventing him from marital obligations.</li>
            <li>If she refuses to live with her husband unjustifiably.</li>
            <li>If the marriage is dissolved (entitled only during Iddat period).</li>
            <li>In case of irregular or void marriage.</li>
            <li>Where she has been taken away forcibly by another person.</li>
            <li>In case the fault is on her own part.</li>
            <li>If she has been imprisoned.</li>
            <li>Apostasy.</li>
          </ul>
        </section>

        {/* Maintenance under Pakistani Law */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Maintenance under Pakistani Law
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Section 9 of the Muslim Family Laws Ordinance, 1961, describes the duty of maintenance:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li><strong>Duty as Husband:</strong> If a husband fails to maintain his wife adequately (or wives equitably), 
            the wife can apply to the Chairman of the Union Council, who constitutes an Arbitration Council to determine the amount.</li>
            <li><strong>Duty as Father:</strong> If a father fails to maintain his child, the mother or grandmother can apply to the Chairman, 
            who constitutes an Arbitration Council to determine the amount.</li>
            <li><strong>Revision:</strong> A husband or wife can apply for revision of the certificate to the Collector, whose decision is final.</li>
            <li><strong>Recovery:</strong> Any unpaid amount is recoverable as arrears of land revenue.</li>
          </ul>
          <p className="text-gray-700 mt-4">
            Section 17-A of the Family Courts Act, 1964, states that in a suit for maintenance, the Family Court shall fix interim monthly maintenance. 
            If the defendant fails to pay, their defense is struck off, and the suit is decreed based on the plaint.
          </p>
        </section>

        {/* General Principles Regarding Maintenance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. General Principles Regarding Maintenance
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li><strong>Wife's Right:</strong> Wife is entitled to maintenance even if she has means or husband is without means.</li>
            <li><strong>Right to Sue:</strong> Wife can sue for maintenance in Arbitration Council or Civil Court.</li>
            <li><strong>Liability in Divorce:</strong> After divorce, wife is entitled to maintenance during Iddat period. 
            (Quran 2:241). If divorce is not communicated, she is entitled until informed.</li>
            <li><strong>Mandatory Will for Widow:</strong> Wife's right to maintenance ceases on husband's death. 
            However, Allah makes mandatory will for maintenance of widow for one year (Quran 2:240). 
            If pregnant, she is entitled until pregnancy is over from deceased's estate.</li>
            <li><strong>Right to Separation:</strong> Under Dissolution of Muslim Marriages Act, 1939, Section 2 (ii), 
            a wife is entitled to dissolution if husband fails to provide maintenance for two years.</li>
            <li><strong>If Father is Poor:</strong> Father cannot escape responsibility due to poor financial situation.</li>
          </ul>
        </section>

        {/* Maintenance of Children */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Maintenance of Children
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>A father is bound to maintain his sons until they attain puberty (18 Years) and his daughters until they are married.</li>
            <li>If a child is disabled, crippled, paralyzed, or chronically ill and unable to earn, the father's responsibility continues.</li>
            <li>He is also responsible for his widowed or divorced daughter.</li>
            <li><strong>Unmarried or Divorced Daughter:</strong> A father is to maintain his unmarried adult daughters.</li>
            <li><strong>Time period for Maintenance:</strong> Father is bound to maintain his son till puberty and daughter till marriage, unless disabled.</li>
            <li><strong>Child Birth Expenses & Medical Treatment:</strong> Wife has the right to claim maintenance during pregnancy, delivery, and other treatment expenses.</li>
            <li><strong>Milk-Suckling Maintenance:</strong> If breastfeeding, the woman gets maintenance for herself for 2 years along with the child, even after divorce.</li>
          </ul>
        </section>

        {/* Quantum of Maintenance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. Quantum of Maintenance
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The quantum of maintenance is not prescribed under any personal law. Guidelines for Family Courts 
            are determined on a case-by-case basis, considering the financial condition of the husband and wife, 
            and other relevant circumstances.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>According to Hanafi school, the status of the wife is considered.</li>
            <li>According to Shafi school, the status and capacity of the husband are determining factors.</li>
            <li>Other jurists consider the status and capacity of both husband and wife.</li>
            <li>Section 17-A allows Family Court to summon documentary evidence to determine defendant's estate and resources.</li>
          </ul>
        </section>

        {/* Past Maintenance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            10. Past Maintenance
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            According to Hanafi school, wife cannot claim past maintenance unless there is an agreement or court decree. 
            However, according to Shafi & Maliki schools, wife is entitled to past maintenance. Pakistani courts do issue decrees on past maintenance.
          </p>
        </section>

        {/* Procedure Where Father/Husband Fails To Pay Maintenance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            11. Procedure Where Father/Husband Fails To Pay Maintenance
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            If a father doesn't pay child maintenance, the court can take legal action, including:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li><strong>Attaching assets:</strong> The court can attach the father's bank accounts, salary, or property.</li>
            <li><strong>Auctioning property:</strong> The court can auction the father's property.</li>
            <li><strong>Arresting the father:</strong> If no assets, the court can arrest and sentence him to jail (6 months to 1 year).</li>
            <li><strong>Decreeing maintenance:</strong> The court can decree a higher maintenance amount and order annual increases.</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default MaintenanceDetail;

