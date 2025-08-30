import React from 'react';

const MuslimFamilyLawsOrdinance = ({ onBack }) => {
  return (
    <div className="section">
      <button onClick={onBack} className="btn-primary mb-4">
        <i className="fas fa-arrow-left mr-2"></i>Back to Topics
      </button>
      
      <div className="content-section topic-content">
        <h1 className="section-header">
          <i className="fas fa-gavel mr-2"></i>Muslim Family Laws Ordinance, 1961 (VIII of 1961)
        </h1>

        {/* Introduction */}
        <div className="mb-8 bg-blue-50 p-6 rounded-lg">
          <p className="text-lg text-gray-700 leading-relaxed">
            An Ordinance to give effect to certain recommendations of the Commission on Marriage and Family Laws.
            <br />
            <span className="font-semibold">Promulgated on:</span> 2 March 1961
          </p>
        </div>

        {/* Section 1: Short title, extent, application and commencement */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 1: Short title, extent, application and commencement
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>This Ordinance may be called the Muslim Family Laws Ordinance, 1961.</li>
              <li>It extends to the whole of the Punjab, and applies to all Muslim citizens of Pakistan, wherever they may be.</li>
              <li>It shall come into force at once.</li>
            </ol>
          </div>
        </section>

        {/* Section 2: Definitions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 2: Definitions
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-700 mb-4">In this Ordinance:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-700">(a) "Arbitration Council"</h3>
                <p className="text-gray-700 text-sm">means a body consisting of the Chairman and representative of each of the parties to a matter under the Ordinance.</p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-700">(b) "Chairman"</h3>
                <p className="text-gray-700 text-sm">means the Chairman of a Union Council, Union Administration or Municipal Committee or any officer authorized by the Government.</p>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-700">(c) "Government"</h3>
                <p className="text-gray-700 text-sm">means Government of the Punjab.</p>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-yellow-700">(d) "prescribed"</h3>
                <p className="text-gray-700 text-sm">means prescribed by rules made under this Ordinance.</p>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg md:col-span-2">
                <h3 className="font-semibold text-red-700">(e) "Union Council"</h3>
                <p className="text-gray-700 text-sm">means a Union Council, Municipal Committee, Cantonment Board, a Union Administration or any other comparable body.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Ordinance to override other laws */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 3: Ordinance to override other laws, etc.
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>The provisions of this Ordinance shall have effect notwithstanding any law, custom or usage, and the registration of Muslim marriages shall take place only in accordance with those provisions.</li>
              <li>The provisions of the Arbitration Act, 1940, the Code of Civil Procedure, 1908, and any other law regulating the procedure of courts, shall not apply to any Arbitration Council.</li>
            </ol>
          </div>
        </section>

        {/* Section 4: Succession */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 4: Succession
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-700">
              In the event of the death of any son or daughter of the propositus before the opening of succession, the children of such son or daughter, if any, living at the time the succession opens, shall per stirpes receive a share equivalent to the share which such son or daughter, as the case may be, would have received if alive.
            </p>
          </div>
        </section>

        {/* Section 5: Registration of marriages */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 5: Registration of marriages
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>Every marriage solemnized under Muslim Law shall be registered in accordance with the provisions of this Ordinance.</li>
              <li>For the purpose of registration of marriages, the Union Council shall grant licenses to one or more persons, to be called Nikah Registrars.</li>
              <li>The Nikah Registrar or the person who solemnizes a Nikah shall accurately fill all the columns of the Nikahnama form.</li>
              <li>Every marriage not solemnized by the Nikah Registrar shall be reported to him by the person who has solemnized such marriage.</li>
              <li>
                Penalties for contravention:
                <ul className="list-disc list-inside ml-6 mt-2">
                  <li>Subsection (2A): Up to one month imprisonment and fine of twenty five thousand rupees</li>
                  <li>Subsection (3): Up to three months imprisonment and fine of one hundred thousand rupees</li>
                </ul>
              </li>
              <li>The form of nikah nama, registers, records, and fees shall be prescribed.</li>
              <li>Any person may inspect the records at the office of the Union Council on payment of prescribed fee.</li>
            </ol>
          </div>
        </section>

        {/* Section 6: Polygamy */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 6: Polygamy
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>No man, during subsistence of an existing marriage, shall contract another marriage except with previous written permission of the Arbitration Council.</li>
              <li>Application for permission must be submitted to the Chairman with prescribed fee and reasons for proposed marriage.</li>
              <li>The Arbitration Council may grant permission if satisfied the marriage is necessary and just.</li>
              <li>Decision may be revised by application to the Collector whose decision is final.</li>
              <li>
                Penalties for contracting marriage without permission:
                <ul className="list-disc list-inside ml-6 mt-2">
                  <li>Immediate payment of entire dower to existing wife/wives</li>
                  <li>Up to one year imprisonment and fine of five hundred thousand rupees</li>
                </ul>
              </li>
            </ol>
          </div>
        </section>

        {/* Section 7: Talaq */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 7: Talaq
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>Any man who wishes to divorce his wife shall give written notice to the Chairman and supply a copy to the wife.</li>
              <li>Contravention is punishable with up to one year imprisonment or fine up to five thousand rupees or both.</li>
              <li>Talaq does not take effect until 90 days after notice is delivered to Chairman.</li>
              <li>Within 30 days, Chairman shall constitute Arbitration Council for reconciliation.</li>
              <li>If wife is pregnant, talaq does not take effect until period mentioned or pregnancy ends, whichever is later.</li>
              <li>Nothing debars wife from remarrying same husband unless termination is for the third time.</li>
            </ol>
          </div>
        </section>

        {/* Section 8: Dissolution of marriage otherwise than by talaq */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 8: Dissolution of marriage otherwise than by talaq
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-700">
              Where the right to divorce has been duly delegated to the wife and she wishes to exercise that right, or where any of the parties to a marriage wishes to dissolve the marriage otherwise than by talaq, the provisions of section 7 shall apply with necessary modifications.
            </p>
          </div>
        </section>

        {/* Section 9: Maintenance */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 9: Maintenance
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>If husband fails to maintain wife adequately or equitably (in case of multiple wives), wife may apply to Chairman who shall constitute Arbitration Council to determine maintenance.</li>
              <li>If father fails to maintain child, mother or grandmother may apply to Chairman for Arbitration Council to determine child maintenance.</li>
              <li>Certificate for maintenance may be revised by application to Collector whose decision is final.</li>
              <li>Commissioner may transfer application for revision to another Collector or Additional Commissioner.</li>
              <li>Any amount payable if not paid in due time shall be recoverable as arrears of land revenue.</li>
            </ol>
          </div>
        </section>

        {/* Section 10: Dower */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 10: Dower
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-700">
              Where no details about the mode of payment of dower are specified in the nikah nama, or the marriage contract, the entire amount of the dower shall be presumed to be payable on demand.
            </p>
          </div>
        </section>

        {/* Section 11: Power to make rules */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Section 11: Power to make rules
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <ol className="list-decimal list-inside text-gray-700 space-y-3">
              <li>The Federal Government (for Cantonment areas) and Provincial Government (for other areas) may make rules to carry into effect the purposes of this Ordinance.</li>
              <li>Breach of rules may be punishable with up to one month imprisonment or fine up to two hundred rupees or both.</li>
              <li>Rules shall be published in official Gazette and have effect as if enacted in this Ordinance.</li>
            </ol>
          </div>
        </section>

        {/* Section 12 & 13: Omitted */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-gold pb-2">
            Sections 12 & 13: Omitted
          </h2>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-700 text-center italic">
              These sections have been omitted from the Ordinance.
            </p>
          </div>
        </section>

        {/* Legal Note */}
        <section className="mb-8">
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Legal Note</h3>
            <p className="text-gray-700 text-sm">
              This Ordinance was originally in the Federal ambit, however, the subject on which this law was enacted devolved to the provinces by virtue of 18th Amendment in the Constitution, hence, it was adapted, with amendments, for the province of the Punjab by the Muslim Family Laws (Amendment) Act 2015 (XIII of 2015).
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MuslimFamilyLawsOrdinance;