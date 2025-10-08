import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe, Bell, Menu, X } from 'lucide-react';

const Header = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <>
      {/* Indian Flag Strip */}
      <div className="flag-strip"></div>
      
      {/* Main Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Ministry Info */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gov-green rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🌾</span>
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900 malayalam">
                    {t('home.title')}
                  </h1>
                  <p className="text-xs text-gray-600">
                    {t('home.supported_by')}
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-gov-green font-medium transition-colors"
              >
                {t('nav.home')}
              </Link>
              <Link 
                to="/query" 
                className="text-gray-700 hover:text-gov-green font-medium transition-colors"
              >
                {t('nav.query')}
              </Link>
              <Link 
                to="/dashboard" 
                className="text-gray-700 hover:text-gov-green font-medium transition-colors"
              >
                {t('nav.dashboard')}
              </Link>
            </nav>

            {/* Right side controls */}
            <div className="flex items-center space-x-4">
              {/* Language Toggle */}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 text-gray-700 hover:text-gov-green transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium">
                  {language === 'en' ? 'മലയാളം' : 'English'}
                </span>
              </button>

              {/* Notifications */}
              <button className="text-gray-700 hover:text-gov-green transition-colors">
                <Bell className="w-5 h-5" />
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-gray-700 hover:text-gov-green transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-white">
              <div className="px-4 py-4 space-y-3">
                <Link 
                  to="/" 
                  className="block text-gray-700 hover:text-gov-green font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.home')}
                </Link>
                <Link 
                  to="/query" 
                  className="block text-gray-700 hover:text-gov-green font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.query')}
                </Link>
                <Link 
                  to="/dashboard" 
                  className="block text-gray-700 hover:text-gov-green font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.dashboard')}
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
