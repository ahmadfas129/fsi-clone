import Link from 'next/link';
import { BookOpen, Target, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          About FinScrecyInx
        </h1>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What is FinScrecyInx?
          </h2>
          <p className="text-gray-700 mb-4">
            FinScrecyInx ranks jurisdictions according to their
            secrecy and the scale of their offshore financial activities. A
            politically neutral ranking, it is a tool for understanding global
            financial secrecy, tax havens or secrecy jurisdictions, and illicit
            financial flows or capital flight.
          </p>
          <p className="text-gray-700">
            The index was created by the Tax Justice Network, a leading
            advocacy group focusing on  international tax and the harmful impacts
            of tax havens, tax avoidance, and evasion on society.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-center mb-4">
              <Target className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-center mb-3">Our Mission</h3>
            <p className="text-gray-600 text-center text-sm">
              To expose financial secrecy and promote transparency in
              international finance for a fairer global economy.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-center mb-4">
              <BookOpen className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-center mb-3">Methodology</h3>
            <p className="text-gray-600 text-center text-sm">
              Rigorous research methodology combining secrecy scores and global
              scale weights to create comprehensive rankings.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-center mb-4">
              <Users className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-center mb-3">Impact</h3>
            <p className="text-gray-600 text-center text-sm">
              Used by researchers, policymakers, and civil society worldwide to
              combat financial secrecy and illicit flows.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How Does It Work?
          </h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">1. Secrecy Score</h3>
              <p>
                The secrecy score assesses 20 key financial secrecy indicators
                (KFSIs) for each jurisdiction. These indicators measure
                different aspects of financial secrecy, from banking secrecy to
                beneficial ownership registration.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">2. Global Scale Weight</h3>
              <p>
                This measures how big a player each jurisdiction is in providing
                financial services to non-residents. It's based on the
                jurisdiction's share of the global market for offshore financial
                services.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">3. FSI Value</h3>
              <p>
                The FSI value combines both the secrecy score and the global
                scale weight to produce a single ranking. This shows each
                jurisdiction's contribution to global financial secrecy.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-3">
            Learn More
          </h2>
          <div className="space-y-2">
            <Link
              href="/citations"
              className="block text-blue-700 hover:text-blue-900 font-semibold"
            >
              → See how the FSI data is being used
            </Link>
            <Link
              href="/faq"
              className="block text-blue-700 hover:text-blue-900 font-semibold"
            >
              → Frequently Asked Questions
            </Link>
            <a
              href="https://taxjustice.net"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-blue-700 hover:text-blue-900 font-semibold"
            >
              → Visit Tax Justice Network
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
