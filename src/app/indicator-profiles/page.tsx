import { BarChart3, Shield, Eye, FileText, Database } from 'lucide-react';

export default function IndicatorProfilesPage() {
  const indicators = [
    {
      id: 1,
      name: 'Banking Secrecy',
      code: 'KFSI-1',
      icon: Shield,
      description: 'Measures the extent to which banking information is kept secret from tax authorities and other legitimate bodies.',
      weight: 100,
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600'
    },
    {
      id: 2,
      name: 'Beneficial Ownership Registration',
      code: 'KFSI-2',
      icon: Eye,
      description: 'Assesses whether companies are required to disclose their true beneficial owners.',
      weight: 100,
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      id: 3,
      name: 'Country-by-Country Reporting',
      code: 'KFSI-3',
      icon: FileText,
      description: 'Evaluates requirements for multinational corporations to report financial information by jurisdiction.',
      weight: 95,
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600'
    },
    {
      id: 4,
      name: 'Public Company Ownership',
      code: 'KFSI-4',
      icon: Database,
      description: 'Measures public access to information about company ownership structures.',
      weight: 90,
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600'
    },
    {
      id: 5,
      name: 'Limited Partnership Transparency',
      code: 'KFSI-5',
      icon: BarChart3,
      description: 'Assesses transparency requirements for limited partnerships and similar structures.',
      weight: 85,
      color: 'bg-yellow-50 border-yellow-200',
      iconColor: 'text-yellow-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Indicator Profiles
          </h1>
          <p className="text-xl text-gray-600">
            Key Financial Secrecy Indicators (KFSIs) used to calculate FinScrecyInx
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Understanding KFSIs
          </h2>
          <p className="text-gray-700 mb-4">
            FinScrecyInx uses 20 Key Financial Secrecy Indicators (KFSIs) to assess 
            jurisdictions. Each indicator measures a different aspect of financial secrecy and is 
            weighted according to its relative importance in facilitating illicit financial flows.
          </p>
          <p className="text-gray-700">
            Click on any indicator below to learn more about its methodology and how it contributes 
            to the overall secrecy score.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {indicators.map((indicator) => {
            const Icon = indicator.icon;
            return (
              <div
                key={indicator.id}
                className={`${indicator.color} border-2 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${indicator.iconColor} bg-white rounded-full p-3`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <span className="text-sm font-semibold text-gray-600">
                    {indicator.code}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {indicator.name}
                </h3>
                <p className="text-gray-700 text-sm mb-4">
                  {indicator.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Weight:</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className={`h-2 rounded-full ${indicator.iconColor.replace('text', 'bg')}`}
                        style={{ width: `${indicator.weight}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold">{indicator.weight}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-blue-900 mb-3">
            View Full Methodology
          </h3>
          <p className="text-blue-800 mb-4">
            For a complete breakdown of all 20 indicators and detailed methodology, 
            download our comprehensive methodology document.
          </p>
          <a
            href="/download-data"
            className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-light transition-colors font-semibold"
          >
            Download Full Methodology
          </a>
        </div>
      </div>
    </div>
  );
}
