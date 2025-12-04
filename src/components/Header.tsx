'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, ChevronDown, Globe, Shield } from 'lucide-react';
import { useState } from 'react';
import finsecrecyLogo from '../lib/finsecrecyidx.png';

export default function Header() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = [
    'English', 'Español', 'Français', 'Deutsch', 'Italiano',
    'Português', '中文', '日本語', '한국어', 'العربية',
    'Русский', 'हिन्दी', 'বাংলা', 'اردو', 'Türkçe',
    'Nederlands', 'Polski', 'Українська', 'Tiếng Việt', 'ไทย'
  ];

  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src={finsecrecyLogo}
                alt="FinSecrecy Index logo"
                className="h-8 w-auto"
              />
              <span className="text-xl font-bold">FinScrecyInx</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link
              href="/full-list"
              className="hover:text-accent transition-colors"
            >
              Full list
            </Link>
            <Link
              href="/latest-updates"
              className="hover:text-accent transition-colors"
            >
              Latest updates
            </Link>
            <Link
              href="/country-profiles"
              className="hover:text-accent transition-colors"
            >
              Country profiles
            </Link>
            <Link
              href="/indicator-profiles"
              className="hover:text-accent transition-colors"
            >
              Indicator profiles
            </Link>

            {/* About Dropdown */}
            <div className="relative">
              <button
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                className="flex items-center hover:text-accent transition-colors"
              >
                About
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {aboutDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-gray-800 rounded-md shadow-lg py-2 z-50">
                  <Link
                    href="/about"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setAboutDropdownOpen(false)}
                  >
                    About the Index
                  </Link>
                  <Link
                    href="/citations"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setAboutDropdownOpen(false)}
                  >
                    Index citations
                  </Link>
                  <Link
                    href="/faq"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setAboutDropdownOpen(false)}
                  >
                    FAQ
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/download-data"
              className="hover:text-accent transition-colors"
            >
              Download data ↗
            </Link>

            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
                className="flex items-center hover:text-accent transition-colors"
              >
                <Globe className="mr-1 h-4 w-4" />
                {selectedLanguage}
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {languageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg py-2 max-h-96 overflow-y-auto z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setLanguageDropdownOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
                        selectedLanguage === lang ? 'bg-gray-50 font-semibold' : ''
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              className="hover:text-accent transition-colors"
            >
              Pricing
            </Link>

            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="hover:text-accent transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded-md transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-accent transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded-md transition-colors"
                >
                  Sign up
                </Link>
              </>
            )}
            
            {/* Admin Button */}
            <Link
              href="/admin-login"
              className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-3 py-2 rounded-md transition-colors font-semibold"
              title="Admin Access"
            >
              <Shield className="h-4 w-4 mr-1" />
              Admin
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-accent"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link
                href="/full-list"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Full list
              </Link>
              <Link
                href="/latest-updates"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Latest updates
              </Link>
              <Link
                href="/country-profiles"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Country profiles
              </Link>
              <Link
                href="/indicator-profiles"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Indicator profiles
              </Link>
              <Link
                href="/about"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About the Index
              </Link>
              <Link
                href="/citations"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Index citations
              </Link>
              <Link
                href="/faq"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link
                href="/download-data"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Download data ↗
              </Link>
              <Link
                href="/pricing"
                className="hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    className="hover:text-accent transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded-md transition-colors text-left"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hover:text-accent transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded-md transition-colors inline-block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign up
                  </Link>
                </>
              )}
              <Link
                href="/admin-login"
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-4 py-2 rounded-md transition-colors font-semibold inline-block"
                onClick={() => setMobileMenuOpen(false)}
              >
                🛡️ Admin Access
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
