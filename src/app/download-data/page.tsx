import { Download, FileSpreadsheet, FileJson, Database, BookOpen } from 'lucide-react';

export default function DownloadDataPage() {
  const datasets = [
    {
      title: 'FSI Rankings 2025',
      description: 'Complete rankings of all jurisdictions with secrecy scores, global scale weights, and FSI values.',
      format: 'CSV, Excel',
      size: '2.4 MB',
      icon: FileSpreadsheet,
      color: 'bg-green-50 border-green-200 text-green-700'
    },
    {
      title: 'Country Indicators Database',
      description: 'Detailed breakdown of all 20 Key Financial Secrecy Indicators for each jurisdiction.',
      format: 'CSV, JSON',
      size: '5.8 MB',
      icon: Database,
      color: 'bg-blue-50 border-blue-200 text-blue-700'
    },
    {
      title: 'Historical Data (2015-2025)',
      description: 'Time-series data showing how jurisdictions have evolved over the past decade.',
      format: 'CSV, Excel',
      size: '12.3 MB',
      icon: FileSpreadsheet,
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      title: 'API Access (JSON)',
      description: 'Programmatic access to FSI data through our RESTful API.',
      format: 'JSON API',
      size: 'Varies',
      icon: FileJson,
      color: 'bg-orange-50 border-orange-200 text-orange-700'
    },
    {
      title: 'Methodology Documentation',
      description: 'Complete methodology guide explaining how the FSI is calculated and updated.',
      format: 'PDF',
      size: '3.2 MB',
      icon: BookOpen,
      color: 'bg-red-50 border-red-200 text-red-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Download Data
          </h1>
          <p className="text-xl text-gray-600">
            Access the complete FinScrecyInx dataset for research, journalism, and advocacy
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Open Data Initiative
          </h2>
          <p className="text-gray-700 mb-4">
            All FSI data is freely available under a Creative Commons license. We believe in transparency 
            and encourage researchers, journalists, policymakers, and civil society to use our data to 
            advance the fight against financial secrecy.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <p className="text-blue-900 font-semibold">
              📌 Please cite: Tax Justice Network (2025). FinScrecyInx 2025. 
              Retrieved from https://finscrecyinx.com
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {datasets.map((dataset, index) => {
            const Icon = dataset.icon;
            return (
              <div
                key={index}
                className={`${dataset.color} border-2 rounded-lg p-6 hover:shadow-lg transition-shadow`}
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon className={`h-10 w-10 ${dataset.color.split(' ')[2]}`} />
                  <span className="text-xs bg-white px-2 py-1 rounded font-semibold">
                    {dataset.size}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {dataset.title}
                </h3>
                <p className="text-gray-700 text-sm mb-4">
                  {dataset.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-600">
                    Format: {dataset.format}
                  </span>
                  <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-light transition-colors flex items-center text-sm font-semibold">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              API Documentation
            </h3>
            <p className="text-gray-700 mb-4">
              Access FSI data programmatically through our RESTful API. Perfect for developers 
              building applications or automated analysis tools.
            </p>
            <a
              href="https://api.fsi.taxjustice.net/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
            >
              View API Docs ↗
            </a>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Bulk Download
            </h3>
            <p className="text-gray-700 mb-4">
              Download the complete FSI dataset in a single archive. Includes all rankings, 
              indicators, and historical data.
            </p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center">
              <Download className="h-4 w-4 mr-2" />
              Download All (18.5 MB)
            </button>
          </div>
        </div>

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-yellow-900 mb-3">
            💡 Need Help?
          </h3>
          <p className="text-yellow-800">
            If you have questions about the data, need custom extracts, or want to discuss 
            research collaborations, please contact us at{' '}
            <a href="mailto:data@taxjustice.net" className="font-semibold underline">
              data@taxjustice.net
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
