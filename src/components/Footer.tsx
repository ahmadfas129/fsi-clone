import Link from 'next/link';
import { Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">About</h3>
            <p className="text-gray-300 text-sm mb-4">
              FinScrecyInx ranks jurisdictions according to their
              secrecy and the scale of their offshore financial activities.
            </p>
            <Link
              href="/about"
              className="text-accent hover:text-accent-light inline-flex items-center"
            >
              Learn more <ExternalLink className="ml-1 h-4 w-4" />
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/full-list"
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  Full List
                </Link>
              </li>
              <li>
                <Link
                  href="/latest-updates"
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  Latest Updates
                </Link>
              </li>
              <li>
                <Link
                  href="/country-profiles"
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  Country Profiles
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm">Tax Justice Network</p>
              <a
                href="mailto:info@taxjustice.net"
                className="text-accent hover:text-accent-light inline-flex items-center"
              >
                <Mail className="mr-2 h-4 w-4" />
                info@taxjustice.net
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} Tax Justice Network. All rights
            reserved.
          </p>
          <p className="mt-2">
            This is a clone project for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
