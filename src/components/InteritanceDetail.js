import React from 'react';

const InheritanceDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>
      
      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-scroll mr-2"></i>Inheritance (وراثت) - Islamic Personal Law
        </h1>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Inheritance is an important branch of the Muslim family law. The death of a person brings about a transfer of most of his rights to persons who are called his heirs and representatives. The Islamic law of inheritance ensures a just distribution of wealth and prevents accumulation into a single entity.
          </p>
        </div>

        {/* Meaning of Inheritance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning of Inheritance
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700">
              The word "Mirath" (ميراث) means inheritance, heritage, and bequest. It is derived from "رث" which means mainly "to inherit". The person who inherits is called "وارث" (heir, inheritor, successor). Inheritance is the transfer of legal ownership of a deceased's assets to his heirs. Its branch of Islamic law is technically known as <strong>'ilm al-fara'id</strong> (علم الفرائض).
            </p>
          </div>
        </section>

        {/* Steps before Estate Division */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Steps Before Division of Estate
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phase I */}
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Phase I: Initial Duties</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Payment of funeral and burial expenses</li>
                <li>Payment of debts (if any)</li>
                <li>Execution of will (if any)</li>
                <li>Distribution of remaining estate according to Sharia</li>
              </ul>
            </div>

            {/* Phase II */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Phase II: Essential Conditions</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Death of the person must be proven</li>
                <li>Heirs must be alive (including unborn child if born alive)</li>
                <li>Estate or property must be left by the deceased</li>
              </ul>
            </div>

            {/* Phase III */}
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Phase III: Obstacles to Succession</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Slavery (now practically not applicable)</li>
                <li>Homicide (killer cannot inherit from victim)</li>
                <li>Difference of religion</li>
                <li>Difference of territorial jurisdiction</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-yellow-50 p-6 rounded-lg">
            <p className="text-gray-700">
              <strong>Note:</strong> Adopted children and illegitimate children have no part in inheritance. However, property may be given to them as a Hiba or by Will.
            </p>
          </div>
        </section>

        {/* Quranic Injunctions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Quranic Injunctions on Inheritance
          </h2>

          <div className="quran-verses space-y-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="arabic-text text-right mb-3 text-xl">
                يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ
              </div>
              <p className="text-gray-700 italic">
                "Allah (thus) directs you as regards your children's inheritance: to the male, a portion equal to that of two females... These are settled portions ordained by Allah; and Allah is All-Knowing, All-Wise." (An-Nisa 4:11)
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="arabic-text text-right mb-3 text-xl">
                وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِنْ لَمْ يَكُنْ لَهُنَّ وَلَدٌ
              </div>
              <p className="text-gray-700 italic">
                "In what your wives leave, your share is half if they leave no child; but if they leave a child, ye get a fourth; after payment of legacies and debts... Thus it is ordained by Allah; and Allah is All-Knowing Most Forbearing." (An-Nisa 4:12)
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="arabic-text text-right mb-3 text-xl">
                يَسْتَفْتُونَكَ قُلِ اللَّهُ يُفْتِيكُمْ فِي الْكَلَالَةِ
              </div>
              <p className="text-gray-700 italic">
                "People ask you to pronounce a ruling concerning inheritance from those who have left behind no lineal heirs (kallalah)... Allah makes (His commandments) clear to you lest you go astray. Allah has full knowledge of everything." (An-Nisa 4:176)
              </p>
            </div>
          </div>
        </section>

        {/* Pakistani Law Provisions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Relevant Provisions in Pakistani Law
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <ul className="list-disc list-inside text-gray-700 space-y-3">
              <li>
                <strong>Section 2 of "The West Pakistan Muslim Personal Law (Shariah Act, 1962":</strong> 
                Provides that inheritance rights are based on Shari'ah.
              </li>
              <li>
                <strong>Section 4 of the Muslim Family Laws Ordinance, 1961:</strong> 
                Provides that the grandchildren of grandparents with predeceased sons or daughters receive the share which the predeceased son or daughter would have received had they been alive at the time of the death of their parent.
              </li>
            </ul>
          </div>
        </section>

        {/* Sunni/Hanfi Law of Succession */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Sunni/Hanfi Law of Succession
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Sharers */}
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">1. Sharers (Ashab ul Faraiz)</h3>
              <p className="text-gray-700 mb-3">Those whose shares are fixed in the Quran:</p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <h4 className="font-semibold text-green-700">Males:</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700">
                    <li>Father</li>
                    <li>Grandfather</li>
                    <li>Uterine brothers</li>
                    <li>Husband</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-green-700">Females:</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700">
                    <li>Wife</li>
                    <li>Daughter</li>
                    <li>Son's daughter</li>
                    <li>Mother</li>
                    <li>Grandmother</li>
                    <li>Full sister</li>
                    <li>Consanguine sister</li>
                    <li>Uterine sister</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Residuaries */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">2. Residuaries (Asabah)</h3>
              <p className="text-gray-700 mb-3">Take the residue after sharers:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Residuaries in their own right</li>
                <li>Residuaries in another's right</li>
                <li>Residuaries together with another</li>
              </ul>
            </div>

            {/* Distant Kindred */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">3. Distant Kindred (Dhauli-arham)</h3>
              <p className="text-gray-700">
                Relations who are neither sharers nor residuaries; they inherit only if there are no sharers or residuaries.
              </p>
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">Distribution Sequence</h3>
            <ol className="list-decimal list-inside text-gray-700 space-y-2">
              <li>First distribute shares amongst Ashab-ul-Farood</li>
              <li>If residue remains, it goes to Secondary Heirs (Residuaries)</li>
              <li>If no Secondary heirs, distribute amongst Distant Kindred</li>
              <li>If no distant kindred or residue remains, it goes to Bait-ul-Maal</li>
            </ol>
          </div>
        </section>

        {/* Shia Law of Inheritance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Shia Law of Inheritance
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <p className="text-gray-700 mb-4">
              Shia law divides legal heirs into three basic classes with the rule that presence of an heir in a higher class excludes those in lower classes.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-100 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Class 1</h3>
                <ul className="list-disc list-inside text-sm text-gray-700">
                  <li>Parents</li>
                  <li>Children and their descendants</li>
                </ul>
              </div>
              
              <div className="bg-blue-100 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Class 2</h3>
                <ul className="list-disc list-inside text-sm text-gray-700">
                  <li>Grandparents</li>
                  <li>Brothers and sisters and their descendants</li>
                </ul>
              </div>
              
              <div className="bg-purple-100 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">Class 3</h3>
                <ul className="list-disc list-inside text-sm text-gray-700">
                  <li>External uncles and aunts</li>
                  <li>Maternal uncles and aunts</li>
                  <li>Their descendants</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">Important Note</h3>
            <p className="text-gray-700">
              The deceased's spouse is dealt with differently and is not excluded by these classes.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              Islam has laid down certain principles and parameters to keep economic life firmly based on the twin concepts of justice and fairplay. The law of inheritance ensures that wealth passes on to legal heirs for wider circulation. It thus makes it impossible for any sort of feudalism or capitalist cartels and monopolies to prosper. Islam does not permit wealth to be hoarded. Once the owner dies, his assets are divided and distributed according to predetermined shares.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InheritanceDetail;