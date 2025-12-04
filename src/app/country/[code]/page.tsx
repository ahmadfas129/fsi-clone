import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCountryByCode, getCountryIndicators } from '@/lib/db';
import { formatNumber } from '@/lib/utils';
import { ArrowLeft, TrendingDown, Globe2, BarChart } from 'lucide-react';

export default function CountryDetailPage({ params }: { params: { code: string } }) {
  const country = getCountryByCode(params.code) as any;

  if (!country) {
    notFound();
  }

  const indicators = getCountryIndicators(country.id);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/full-list"
          className="inline-flex items-center text-primary hover:text-primary-light mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Full List
        </Link>

        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {country.name}
              </h1>
              <p className="text-xl text-gray-600">{country.code}</p>
            </div>
            <div className="bg-primary text-white rounded-lg px-6 py-4 text-center">
              <div className="text-sm uppercase tracking-wide mb-1">Rank</div>
              <div className="text-4xl font-bold">#{country.rank}</div>
            </div>
          </div>

          {country.description && (
            <p className="text-gray-700 text-lg mb-6">{country.description}</p>
          )}

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <TrendingDown className="h-8 w-8 text-red-600 mr-3" />
                <h3 className="font-bold text-gray-900">Secrecy Score</h3>
              </div>
              <p className="text-3xl font-bold text-red-600 mb-2">
                {formatNumber(country.secrecy_score)}
              </p>
              <div className="w-full bg-white rounded-full h-3">
                <div
                  className="bg-red-600 h-3 rounded-full"
                  style={{ width: `${country.secrecy_score}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <Globe2 className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="font-bold text-gray-900">Global Scale Weight</h3>
              </div>
              <p className="text-3xl font-bold text-blue-600">
                {formatNumber(country.global_scale_weight)}%
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Share of global offshore financial services
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <BarChart className="h-8 w-8 text-purple-600 mr-3" />
                <h3 className="font-bold text-gray-900">FSI Value</h3>
              </div>
              <p className="text-3xl font-bold text-purple-600">
                {formatNumber(country.fsi_value, 0)}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Combined secrecy and scale measure
              </p>
            </div>
          </div>
        </div>

        {indicators.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Key Indicators
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {indicators.map((indicator: any) => (
                <div
                  key={indicator.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <h3 className="font-bold text-gray-900 mb-2">
                    {indicator.indicator_name}
                  </h3>
                  <p className="text-gray-600 mb-2">{indicator.indicator_value}</p>
                  {indicator.indicator_score && (
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                        <div
                          className="bg-accent h-2 rounded-full"
                          style={{ width: `${indicator.indicator_score}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        {indicator.indicator_score}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
