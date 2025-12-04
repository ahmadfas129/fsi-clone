import Link from 'next/link';
import { getAllCountries, getAllNews } from '@/lib/db';
import { ArrowRight, TrendingDown, Shield, Globe2 } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

export default function Home() {
  const countries = getAllCountries();
  const topCountries = countries.slice(0, 10);
  const news = getAllNews(3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              FinScrecyInx
            </h1>
            <p className="text-2xl md:text-3xl mb-4 text-gray-100">
              The world's biggest enablers of financial secrecy
            </p>
            <p className="text-lg text-gray-200 mb-8">
              Last updated 3 June 2025
            </p>
            <Link
              href="/full-list"
              className="inline-flex items-center bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg"
            >
              SEE FULL LIST
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Top 10 Countries Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Top 10 Financial Secrecy Jurisdictions
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jurisdiction
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Secrecy Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Global Scale Weight
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    FSI Value
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topCountries.map((country: any) => (
                  <tr key={country.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {country.rank}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        href={`/country/${country.code}`}
                        className="text-sm font-medium text-primary hover:text-primary-light"
                      >
                        {country.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatNumber(country.secrecy_score)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatNumber(country.global_scale_weight)}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatNumber(country.fsi_value, 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/full-list"
              className="inline-flex items-center text-primary hover:text-primary-light font-semibold"
            >
              View all {countries.length} jurisdictions
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Two main factors behind financial secrecy complicity
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <TrendingDown className="h-12 w-12 text-secondary" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold mb-3">Secrecy Score</h3>
                  <p className="text-gray-600">
                    How secretive is the jurisdiction? The secrecy score
                    measures the extent to which a jurisdiction's legal and
                    administrative systems enable the concealment of ownership
                    and financial information.
                  </p>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <Globe2 className="h-12 w-12 text-accent" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold mb-3">Global Scale Weight</h3>
                  <p className="text-gray-600">
                    How big a player is the jurisdiction in global finance?
                    This measures the jurisdiction's share of the global
                    market for offshore financial services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Latest Updates</h2>
            <Link
              href="/latest-updates"
              className="text-primary hover:text-primary-light font-semibold inline-flex items-center"
            >
              View all
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item: any) => (
              <div key={item.id} className="card">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.excerpt}</p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-light font-semibold inline-flex items-center"
                >
                  Read more on www.taxjustice.net
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Index Citations Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-6">
            Index Citations
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Data in action: FinScrecyInx contributes to a wider
            understanding of the impact of financial secrecy on society.
          </p>
          <div className="text-center">
            <Link
              href="/citations"
              className="btn-primary"
            >
              Explore Citations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
