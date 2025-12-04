import Link from 'next/link';
import { getAllCountries } from '@/lib/db';
import { formatNumber } from '@/lib/utils';
import { ArrowUpDown } from 'lucide-react';

export default function FullListPage() {
  const countries = getAllCountries();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Full Jurisdiction List
          </h1>
          <p className="text-xl text-gray-600">
            Ranking of {countries.length} jurisdictions by their contribution to
            global financial secrecy
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    <div className="flex items-center">
                      Rank
                      <ArrowUpDown className="ml-1 h-4 w-4" />
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Jurisdiction
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Secrecy Score
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Global Scale Weight
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    FSI Value
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {countries.map((country: any, index) => (
                  <tr
                    key={country.id}
                    className={`hover:bg-gray-50 ${
                      index < 3 ? 'bg-red-50' : ''
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                          country.rank === 1
                            ? 'bg-red-600 text-white'
                            : country.rank === 2
                            ? 'bg-orange-500 text-white'
                            : country.rank === 3
                            ? 'bg-yellow-500 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {country.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {country.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {country.code}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatNumber(country.secrecy_score)}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className="bg-secondary h-2 rounded-full"
                          style={{
                            width: `${country.secrecy_score}%`,
                          }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatNumber(country.global_scale_weight)}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatNumber(country.fsi_value, 0)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Link
                        href={`/country/${country.code}`}
                        className="text-primary hover:text-primary-light font-medium"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Understanding the Rankings</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              FinScrecyInx ranks jurisdictions according to their
              secrecy and the scale of their offshore financial activities. A
              politically neutral ranking, it is a tool for understanding global
              financial secrecy, tax havens, and illicit financial flows.
            </p>
            <p>
              <strong>Secrecy Score:</strong> Measures the extent to which a
              jurisdiction's legal and administrative systems enable the
              concealment of ownership and financial information.
            </p>
            <p>
              <strong>Global Scale Weight:</strong> Represents the jurisdiction's
              share of the global market for offshore financial services.
            </p>
            <p>
              <strong>FSI Value:</strong> Combines both factors to provide an
              overall ranking of each jurisdiction's contribution to global
              financial secrecy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
