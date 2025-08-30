import React from 'react';

const WakfDetail = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>
      
      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-hands-helping mr-2"></i>Wakf (وقف) - Islamic Personal Law
        </h1>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Wakf (also spelled as Waqf) is a charitable endowment under Islamic law where a person dedicates a portion of their wealth, property, or asset to a religious, social, or charitable cause. This dedication is for the benefit of others, such as providing for the poor, building a mosque, or funding education. Once dedicated, the property is no longer owned by the individual and becomes inalienable. The practice of Wakf is regarded as a highly meritorious act in Islam, aiming to achieve religious rewards for the donor.
          </p>
        </div>

        {/* Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Definition of Wakf
          </h2>
          
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 italic">
              "Wakf is the transfer of ownership of property from a person to Allah forever." - Imam Malik
            </p>
          </div>
        </section>

        {/* Essentials for Establishing a Wakf */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Essentials for Establishing a Wakf
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Intention */}
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">1. Intention (Niyyah)</h3>
              <p className="text-gray-700">
                The individual creating the Wakf must have a clear intention to dedicate their property or wealth to a charitable or religious cause. This intention must be expressed clearly at the time of creation.
              </p>
            </div>

            {/* Declaration */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">2. Declaration (Ijaab)</h3>
              <p className="text-gray-700">
                There must be a formal declaration of the Wakf by the person who is creating it. This declaration, whether written or verbal, signifies the person's intent to dedicate the property to a specific purpose.
              </p>
            </div>

            {/* Property */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">3. Property (Mamlūk)</h3>
              <p className="text-gray-700">
                The property dedicated as Wakf must be lawful and inalienable. It should be capable of generating income or be used in a way that benefits the intended charitable cause.
              </p>
            </div>

            {/* Permanent Nature */}
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">4. Permanent Nature (Istismar)</h3>
              <p className="text-gray-700">
                A key principle of Wakf is that the dedication of property should be permanent, meaning the property cannot be sold, inherited, or gifted once it has been dedicated as Wakf.
              </p>
            </div>

            {/* Beneficiaries */}
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">5. Beneficiaries (Mustahiqqin)</h3>
              <p className="text-gray-700">
                The Wakf must be dedicated to a specific cause or set of beneficiaries, which can include individuals (like the poor), religious institutions, or charitable causes.
              </p>
            </div>

            {/* Control and Supervision */}
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">6. Control and Supervision (Mutawalli)</h3>
              <p className="text-gray-700">
                A Wakf requires a manager or overseer, known as a Mutawalli or Wali, who is responsible for maintaining the Wakf property and ensuring it is being used according to the established intentions.
              </p>
            </div>
          </div>
        </section>

        {/* Lawful Objects of Wakf */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Lawful Objects of Wakf under Islamic Law
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <p className="text-gray-700 mb-4">
              In Islamic Law, the object (purpose) of Wakf must be religious, charitable, or socially beneficial. The object must be something that is approved by Shariah (Islamic principles) and considered Halal (permissible).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Construction and Maintenance of Mosques */}
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">1. Construction and Maintenance of Mosques</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Paying for construction or renovation</li>
                <li>Covering electricity and water bills</li>
                <li>Providing salaries to Imams and Muazzins</li>
                <li>Supplying Qurans and other religious books</li>
              </ul>
            </div>

            {/* Religious Education */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">2. Religious Education and Institutions</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Establishment and running of madrasas (Islamic schools)</li>
                <li>Paying for teachers, students, and educational materials</li>
                <li>Scholarships for poor but intelligent students</li>
              </ul>
            </div>

            {/* Relief for the Poor */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">3. Relief for the Poor and Needy</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Food, clothing, shelter, and medicine</li>
                <li>Monthly support to orphans, widows, or elderly people</li>
                <li>Community kitchens or shelters</li>
              </ul>
            </div>

            {/* Health Services */}
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">4. Health Services</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Building hospitals, dispensaries, or clinics</li>
                <li>Funding doctors' salaries and medicines</li>
                <li>Healthcare equipment</li>
              </ul>
            </div>

            {/* Burial Services */}
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">5. Burial and Funeral Services</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Graveyards and burial grounds</li>
                <li>Expenses of funeral services for poor Muslims</li>
                <li>Maintenance of graves and cleanliness</li>
              </ul>
            </div>

            {/* Public Welfare */}
            <div className="bg-indigo-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">6. Public Welfare Services</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Building roads, bridges, and wells</li>
                <li>Providing clean drinking water</li>
                <li>Supporting disabled persons</li>
                <li>Helping travelers (Ibn al-Sabeel)</li>
              </ul>
            </div>

            {/* Support for Orphans and Widows */}
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">7. Support for Orphans and Widows</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Housing, food, and education for orphans</li>
                <li>Monthly financial support or job training for widows</li>
              </ul>
            </div>

            {/* Knowledge Resources */}
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">8. Providing Books and Knowledge Resources</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Printing and distributing Islamic books</li>
                <li>Setting up libraries or research centers</li>
                <li>Supporting Islamic scholars and research</li>
              </ul>
            </div>

            {/* Help to Students */}
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-800 mb-3">9. Financial Help to Needy Students</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Providing scholarships and stipends</li>
                <li>Covering exam fees, uniforms, and stationery</li>
              </ul>
            </div>

            {/* Defense of Islam */}
            <div className="bg-cyan-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">10. Defense of Islam and Promotion of Da'wah</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Supporting Islamic preaching and missionaries</li>
                <li>Setting up centers for Da'wah work</li>
                <li>Public education about Islam</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-red-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-red-800 mb-3">Important Note</h3>
            <p className="text-gray-700">
              Any purpose that is against Islamic teachings, selfish, or for personal benefit is not valid. For example, a Wakf for building a cinema or gambling house, or for the personal gain of the Wakif is not allowed.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              Wakf serves as a powerful tool for promoting social welfare, religious education, and community development. By creating Wakf, a person ensures that their wealth continues to benefit others long after their death, generating rewards in the Hereafter. However, the intention, clear declaration, and permanent nature of the property involved are crucial to ensuring the validity and sustainability of the Wakf. The lawful objects of a Wakf are aimed at benefiting the broader community, and they must always comply with Islamic teachings to ensure that the benefits are correctly aligned with religious and social goals.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WakfDetail;