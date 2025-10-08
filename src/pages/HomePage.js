import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Mic, Camera, MessageCircle, ArrowRight, AlertTriangle, TrendingUp, Users, Droplets, Calendar, Leaf, Building } from 'lucide-react';

const HomePage = () => {
  const { t } = useLanguage();
  const [selectedInput, setSelectedInput] = useState('voice');

  const recentUpdates = [
    {
      id: 1,
      type: 'weather',
      title: { en: 'Heavy Rainfall Alert', ml: 'കനത്ത മഴ അലേർട്ട്' },
      description: { en: 'Heavy rainfall expected in next 48 hours. Avoid field work.', ml: 'അടുത്ത 48 മണിക്കൂറിനുള്ളിൽ കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു. വയൽ ജോലി ഒഴിവാക്കുക.' },
      date: '2024-01-15',
      icon: AlertTriangle,
      color: 'text-orange-600'
    },
    {
      id: 2,
      type: 'pest',
      title: { en: 'Pest Advisory - Rice', ml: 'കീട ഉപദേശം - നെല്ല്' },
      description: { en: 'Brown plant hopper infestation reported in nearby areas.', ml: 'അയൽ പ്രദേശങ്ങളിൽ ബ്രൗൺ പ്ലാന്റ് ഹോപ്പർ ബാധ റിപ്പോർട്ട് ചെയ്തിരിക്കുന്നു.' },
      date: '2024-01-14',
      icon: TrendingUp,
      color: 'text-red-600'
    },
    {
      id: 3,
      type: 'scheme',
      title: { en: 'PM-KISAN Scheme Update', ml: 'പിഎം-കിസാൻ പദ്ധതി അപ്ഡേറ്റ്' },
      description: { en: 'New installment of ₹2000 released for eligible farmers.', ml: 'യോഗ്യരായ കർഷകർക്ക് ₹2000 ന്റെ പുതിയ ഇൻസ്റ്റാൾമെന്റ് പുറത്തിറക്കി.' },
      date: '2024-01-13',
      icon: Building,
      color: 'text-green-600'
    }
  ];

  const quickLinks = [
    {
      title: { en: 'Weather Forecast', ml: 'കാലാവസ്ഥാ പ്രവചനം' },
      icon: Droplets,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: { en: 'Crop Calendar', ml: 'വിള കലണ്ടർ' },
      icon: Calendar,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: { en: 'Expert Connect', ml: 'വിദഗ്ദ്ധ ബന്ധം' },
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: { en: 'Government Schemes', ml: 'സർക്കാർ പദ്ധതികൾ' },
      icon: Building,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gov-green to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 malayalam">
              {t('home.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-2 opacity-90">
              {t('home.subtitle')}
            </p>
            <p className="text-lg opacity-75">
              {t('home.supported_by')}
            </p>
          </div>
        </div>
      </section>

      {/* Query Input Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gov-green rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🧠</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('home.how_can_help')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('home.query_description')}
            </p>
          </div>

          {/* Input Method Selection */}
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={() => setSelectedInput('voice')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                selectedInput === 'voice'
                  ? 'bg-gov-green text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-gov-green'
              }`}
            >
              <Mic className="w-5 h-5" />
              <span>{t('home.voice_input')}</span>
            </button>
            <button
              onClick={() => setSelectedInput('image')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                selectedInput === 'image'
                  ? 'bg-gov-green text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-gov-green'
              }`}
            >
              <Camera className="w-5 h-5" />
              <span>{t('home.image_input')}</span>
            </button>
            <button
              onClick={() => setSelectedInput('text')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                selectedInput === 'text'
                  ? 'bg-gov-green text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-gov-green'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t('home.text_input')}</span>
            </button>
          </div>

          {/* Voice Input Interface */}
          {selectedInput === 'voice' && (
            <div className="text-center">
              <div className="w-32 h-32 bg-gov-light-green rounded-full flex items-center justify-center mx-auto mb-6 cursor-pointer hover:bg-green-200 transition-colors">
                <Mic className="w-12 h-12 text-gov-green" />
              </div>
              <p className="text-lg text-gray-700 mb-4 malayalam">
                {t('home.tap_to_speak')}
              </p>
              <p className="text-sm text-gray-500">
                {t('home.language_support')}
              </p>
            </div>
          )}

          {/* Image Input Interface */}
          {selectedInput === 'image' && (
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-6 cursor-pointer hover:bg-gray-200 transition-colors border-2 border-dashed border-gray-300">
                <Camera className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-lg text-gray-700 mb-4">
                {t('home.smart_analysis')}
              </p>
              <p className="text-sm text-gray-500">
                Upload crop images for disease/pest identification
              </p>
            </div>
          )}

          {/* Text Input Interface */}
          {selectedInput === 'text' && (
            <div className="text-center">
              <div className="w-32 h-32 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 cursor-pointer hover:bg-blue-200 transition-colors">
                <MessageCircle className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-lg text-gray-700 mb-4">
                {t('home.smart_chat')}
              </p>
              <p className="text-sm text-gray-500">
                Type your agricultural questions
              </p>
            </div>
          )}

          {/* Get Started Button */}
          <div className="text-center mt-8">
            <Link
              to="/query"
              className="inline-flex items-center space-x-2 bg-gov-green hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
            >
              <span>{t('home.get_started')}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Updates Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            {t('home.recent_updates')}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentUpdates.map((update) => {
              const IconComponent = update.icon;
              return (
                <div key={update.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-full ${update.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                      <IconComponent className={`w-6 h-6 ${update.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {update.title[t('language')]}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {update.description[t('language')]}
                      </p>
                      <p className="text-xs text-gray-500">
                        {update.date}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Quick Access
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => {
              const IconComponent = link.icon;
              return (
                <div key={index} className="text-center p-6 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                  <div className={`w-16 h-16 ${link.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="font-medium text-gray-900">
                    {link.title[t('language')]}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 malayalam">
              {t('home.title')}
            </h3>
            <p className="text-gray-400 mb-6">
              {t('home.subtitle')}
            </p>
            <p className="text-sm text-gray-500">
              © 2024 AI-Based Farmer Query Support and Advisory System. Smart India Hackathon Project.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
