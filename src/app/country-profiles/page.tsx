import Link from 'next/link';
import { getAllCountries } from '@/lib/db';
import { Search, Globe } from 'lucide-react';

export default function CountryProfilesPage() {
  const countries = getAllCountries();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Country Profiles
          </h1>
          <p className="text-xl text-gray-600">
            Explore detailed profiles of jurisdictions in FinScrecyInx
          </p>
        </div>

        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Search className="h-5 w-5 text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search for a jurisdiction..."
              className="flex-1 outline-none text-gray-700"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((country: any) => (
            <Link
              key={country.id}
              href={`/country/${country.code}`}
              className="card hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {country.name}
                  </h3>
                  <p className="text-sm text-gray-500">{country.code}</p>
                </div>
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center font-bold">
                  #{country.rank}
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Secrecy Score:</span>
                  <span className="font-semibold">{country.secrecy_score}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">FSI Value:</span>
                  <span className="font-semibold">{country.fsi_value}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm line-clamp-2">
                {country.description}
              </p>
              <div className="mt-4 flex items-center text-primary font-semibold">
                <Globe className="h-4 w-4 mr-2" />
                View Full Profile
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
