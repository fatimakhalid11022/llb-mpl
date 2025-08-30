import React from 'react';

const GuardiansWardsAct = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>
      
      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-balance-scale mr-2"></i>THE GUARDIANS AND WARDS ACT, 1890 - As a Source of Law
        </h1>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            The Guardians and Wards Act, 1890, is a seminal statutory law that serves as the primary secular framework for the appointment and regulation of guardians for minors in Pakistan. It consolidates and amends the law relating to guardians and wards, providing a comprehensive code for the protection of minors' persons and properties. The Act seeks to guide the courts, guardians, and all interested parties in matters affecting the welfare of a minor, which is the paramount consideration in all proceedings under this Act.
          </p>
        </div>

        {/* Meaning and Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            1. Meaning and Definition of the Act
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Literal Meaning</h3>
              <p className="text-gray-700">
                The term "Guardian" means a person having the care of the person of a minor or of his property, or of both his person and property. A "Ward" is a minor for whom such a guardian has been appointed.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Definition</h3>
              <p className="text-gray-700">
                The Guardians and Wards Act, 1890, is a codified law enacted by the legislature to define the process for appointing guardians for minors, to outline their duties, rights, and liabilities, and to provide a mechanism for the courts to supervise their conduct to ensure the welfare of the child.
              </p>
            </div>
          </div>
        </section>

        {/* Brief Introduction */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            2. Brief Introduction to the Act
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-green-700">1890</div>
                <div className="text-sm text-gray-600">Enacted</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-blue-700">4</div>
                <div className="text-sm text-gray-600">Chapters</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-purple-700">Pakistan</div>
                <div className="text-sm text-gray-600">Applicability</div>
              </div>
            </div>
            
            <p className="text-gray-700">
              The Act was passed on 21st March 1890 and came into force on 1st July 1890. It extends to the whole of Pakistan. It consists of four chapters and numerous sections that systematically deal with the entire process of guardianship, from application to the termination of a guardian's authority. The Act operates alongside personal laws (like Islamic law for Muslims) but provides the procedural backbone for all guardianship matters in civil courts.
            </p>
          </div>
        </section>

        {/* Justification as Primary Source */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            3. Justification of the Act as a Primary Source of Law
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700">
              The Act is the primary <span className="font-semibold">statutory</span> source of law for guardianship matters of all minors in Pakistan, regardless of their personal religion. It is binding on all courts, and its provisions must be followed in the appointment and supervision of guardians. It provides a clear, structured, and welfare-oriented process that fills gaps and standardizes procedures across the country, ensuring the minor's best interests are protected by the state.
            </p>
          </div>
        </section>

        {/* Compilation */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            4. Compilation of the Act
          </h2>

          <div className="bg-green-50 p-6 rounded-lg">
            <p className="text-gray-700">
              The Act was compiled and enacted by the central legislature of British India. It has been amended several times to adapt to the changing legal landscape, most notably through the Federal Laws (Revision and Declaration) Ordinance, 1981. Its current form, as applicable in Pakistan, is a result of these amendments and adaptations post-independence.
            </p>
          </div>
        </section>

        {/* Salient Features */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            5. Salient Features of the Act
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500">
              <h3 className="font-semibold text-green-700 mb-2">Welfare-Oriented</h3>
              <p className="text-sm text-gray-600">The child's welfare is the paramount consideration (Section 17)</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-700 mb-2">Comprehensive</h3>
              <p className="text-sm text-gray-600">Covers all aspects of guardianship</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">
              <h3 className="font-semibold text-purple-700 mb-2">Procedural</h3>
              <p className="text-sm text-gray-600">Detailed procedures for application and hearing</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-500">
              <h3 className="font-semibold text-yellow-700 mb-2">Supervisory</h3>
              <p className="text-sm text-gray-600">Continuing court supervision over guardians</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500">
              <h3 className="font-semibold text-red-700 mb-2">Hierarchical</h3>
              <p className="text-sm text-gray-600">Defines jurisdiction and allows appeals</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
              <h3 className="font-semibold text-indigo-700 mb-2">Enforceable</h3>
              <p className="text-sm text-gray-600">Provides penalties for contravention (e.g., Section 44)</p>
            </div>
          </div>
        </section>

        {/* Legal Status and Authority */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            6. Legal Status and Authority of the Act
          </h2>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <p className="text-gray-700">
              The Act derives its authority from the sovereign power of the state. As an Act of Parliament, it holds the highest legal authority in its domain, subject only to the Constitution of Pakistan. All courts are bound to follow its provisions in matters of guardianship and wards. Its authority is definitive (Qat'i) and must be applied directly.
            </p>
          </div>
        </section>

        {/* Kinds of Legal Rules */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            7. The Kinds of Legal Rules (Ahkam) in the Act
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Procedural Rules</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Application process</li>
                <li>Jurisdiction (Section 9)</li>
                <li>Petition content (Section 10)</li>
                <li>Notice requirements (Section 11)</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3">Substantive Rules</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Appointment conditions (Sections 7, 17, 19)</li>
                <li>Duties of guardians (Sections 24, 27)</li>
                <li>Fiduciary rules (Section 20)</li>
                <li>Powers and limitations (Sections 28, 29)</li>
                <li>Termination rules (Sections 39, 40, 41)</li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3">Penal Rules</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Penalties for removing ward from jurisdiction (Section 44)</li>
                <li>Penalties for contumacy (Section 45)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Status of Ruling */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            8. Status of Ruling
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-green-700 mb-3">Mandatory Orders</h3>
              <p className="text-gray-700">e.g., an order appointing a guardian (Section 7)</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-blue-700 mb-3">Prohibitory Orders</h3>
              <p className="text-gray-700">e.g., preventing removal of a ward without leave (Section 26)</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-yellow-700 mb-3">Directory Instructions</h3>
              <p className="text-gray-700">e.g., guidance on minor's welfare (Section 17)</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-purple-700 mb-3">Permissive Provisions</h3>
              <p className="text-gray-700">e.g., permission to dispose of property (Section 29)</p>
            </div>
          </div>
        </section>

        {/* Legislative Functions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            9. Legislative Functions of the Act
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-gavel text-2xl text-green-600"></i>
                </div>
                <h3 className="font-semibold text-green-700">Direct Application</h3>
                <p className="text-sm text-gray-600">Clear text applied by courts</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-balance-scale text-2xl text-blue-600"></i>
                </div>
                <h3 className="font-semibold text-blue-700">Judicial Interpretation</h3>
                <p className="text-sm text-gray-600">Courts interpret provisions</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-book text-2xl text-purple-600"></i>
                </div>
                <h3 className="font-semibold text-purple-700">Procedural Guidance</h3>
                <p className="text-sm text-gray-600">Complete procedure for cases</p>
              </div>
            </div>
          </div>
        </section>

        {/* Position in Pakistan */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            10. Position in Pakistan
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">
              The Guardians and Wards Act, 1890, remains a fundamental law in Pakistan. It is a key statute used by family courts to decide matters of custody and guardianship. While Article 227 of the Constitution of Pakistan, 1973, requires laws to be brought into conformity with the Injunctions of Islam, this Act is generally seen as operating within the Islamic legal framework by prioritizing the welfare of the child—a principle strongly emphasized in Islamic law.
            </p>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Constitutional Reference:</h4>
              <p className="text-gray-700 text-sm">
                Article 227: "All existing laws shall be brought in conformity with the injunctions of Islam as laid down in the holy Quran and Sunnah, and no law shall be enacted which is repugnant to such Injunctions."
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Conclusion</h3>
            <p className="text-gray-700">
              To conclude, the Guardians and Wards Act, 1890, is the primary statutory source for the law of guardianship in Pakistan. It provides a detailed, procedural, and substantive code that places the welfare of the minor at the center of all decisions. It empowers the courts to act as the ultimate guardian for protecting the rights of minors regarding their person and property.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GuardiansWardsAct;