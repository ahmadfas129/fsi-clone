import { Award, BookMarked, FileText } from 'lucide-react';

export default function CitationsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Index Citations
        </h1>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Data in Action
          </h2>
          <p className="text-gray-700 mb-6">
            FinScrecyInx contributes to a wider understanding of
            the impact of financial secrecy on society. Experts around the
            world use it to enrich their work, from academic research to policy
            recommendations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
            <div className="flex justify-center mb-4">
              <FileText className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-center mb-2 text-gray-900">
              Academic Research
            </h3>
            <p className="text-center text-sm text-gray-700">
              Cited in hundreds of peer-reviewed academic papers exploring
              financial secrecy and tax havens.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
            <div className="flex justify-center mb-4">
              <BookMarked className="h-12 w-12 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-center mb-2 text-gray-900">
              Policy Development
            </h3>
            <p className="text-center text-sm text-gray-700">
              Used by governments and international organizations to inform
              policy on financial transparency.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
            <div className="flex justify-center mb-4">
              <Award className="h-12 w-12 text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-center mb-2 text-gray-900">
              Media Coverage
            </h3>
            <p className="text-center text-sm text-gray-700">
              Featured in major news outlets worldwide to contextualize stories
              on tax evasion and corruption.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Example Uses
          </h2>
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-bold text-lg mb-2">
                International Monetary Fund (IMF)
              </h3>
              <p className="text-gray-700">
                The IMF has used FSI data in research on spillovers from
                offshore financial centers and their impact on global financial
                stability.
              </p>
            </div>

            <div className="border-l-4 border-secondary pl-4">
              <h3 className="font-bold text-lg mb-2">
                European Parliament
              </h3>
              <p className="text-gray-700">
                Referenced in parliamentary debates and reports on tax evasion,
                money laundering, and financial transparency in the European
                Union.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4">
              <h3 className="font-bold text-lg mb-2">
                Academic Institutions
              </h3>
              <p className="text-gray-700">
                Universities worldwide use the FSI as a teaching tool and data
                source for research on international finance and development
                economics.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3">How to Cite</h3>
          <div className="bg-white rounded p-4 font-mono text-sm text-gray-800">
            Tax Justice Network (2025). FinScrecyInx 2025. Retrieved
            from https://finscrecyinx.com
          </div>
        </div>
      </div>
    </div>
  );
}
