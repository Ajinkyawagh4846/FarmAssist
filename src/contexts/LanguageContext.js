import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // 'en' for English, 'ml' for Malayalam

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ml' : 'en');
  };

  const t = (key) => {
    const translations = {
      // Header & Navigation
      'nav.home': { en: 'Home', ml: 'ഹോം' },
      'nav.query': { en: 'Ask Query', ml: 'ചോദ്യം ചോദിക്കുക' },
      'nav.dashboard': { en: 'Dashboard', ml: 'ഡാഷ്ബോർഡ്' },
      'nav.language': { en: 'Language', ml: 'ഭാഷ' },
      
      // Homepage
      'home.title': { en: 'കേരള കൃഷി സഹായി', ml: 'കേരള കൃഷി സഹായി' },
      'home.subtitle': { en: 'AI-Powered Agricultural Advisory Platform', ml: 'AI-പവർഡ് കാർഷിക ഉപദേശ പ്ലാറ്റ്ഫോം' },
      'home.supported_by': { en: 'Supported by Government of India', ml: 'ഇന്ത്യാ സർക്കാരിന്റെ പിന്തുണയോടെ' },
      'home.how_can_help': { en: 'How can I help you?', ml: 'എങ്ങനെ സഹായിക്കാം?' },
      'home.query_description': { en: 'Speak, capture, or type your agricultural query - Our AI is here to help.', ml: 'നിങ്ങളുടെ കാർഷിക ചോദ്യം സംസാരിക്കുക, ചിത്രമെടുക്കുക, അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക - ഞങ്ങളുടെ AI സഹായിക്കാൻ ഇവിടെയുണ്ട്.' },
      'home.voice_input': { en: 'Voice', ml: 'വോയ്സ്' },
      'home.image_input': { en: 'Image', ml: 'ചിത്രം' },
      'home.text_input': { en: 'Text', ml: 'ടെക്സ്റ്റ്' },
      'home.ai_recognition': { en: 'AI Recognition', ml: 'AI അംഗീകരണം' },
      'home.smart_analysis': { en: 'Smart Analysis', ml: 'സ്മാർട്ട് വിശകലനം' },
      'home.smart_chat': { en: 'Smart Chat', ml: 'സ്മാർട്ട് ചാറ്റ്' },
      'home.tap_to_speak': { en: 'Tap to speak', ml: 'സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക' },
      'home.language_support': { en: 'Malayalam & English supported', ml: 'മലയാളം & ഇംഗ്ലീഷ് പിന്തുണ' },
      'home.get_started': { en: 'Get Started', ml: 'ആരംഭിക്കുക' },
      
      // Recent Updates
      'home.recent_updates': { en: 'Recent Updates & Advisories', ml: 'സമീപകാല അപ്ഡേറ്റുകളും ഉപദേശങ്ങളും' },
      'home.weather_alert': { en: 'Weather Alert', ml: 'കാലാവസ്ഥാ അലേർട്ട്' },
      'home.pest_advisory': { en: 'Pest Advisory', ml: 'കീട ഉപദേശം' },
      'home.government_schemes': { en: 'Government Schemes', ml: 'സർക്കാർ പദ്ധതികൾ' },
      
      // Query Page
      'query.title': { en: 'Submit Your Query', ml: 'നിങ്ങളുടെ ചോദ്യം സമർപ്പിക്കുക' },
      'query.enter_question': { en: 'Enter your agricultural question', ml: 'നിങ്ങളുടെ കാർഷിക ചോദ്യം നൽകുക' },
      'query.upload_image': { en: 'Upload crop image (optional)', ml: 'വിള ചിത്രം അപ്ലോഡ് ചെയ്യുക (ഓപ്ഷണൽ)' },
      'query.location': { en: 'Location', ml: 'സ്ഥലം' },
      'query.crop_type': { en: 'Crop Type', ml: 'വിളയുടെ തരം' },
      'query.submit': { en: 'Submit Query', ml: 'ചോദ്യം സമർപ്പിക്കുക' },
      'query.voice_input': { en: 'Voice Input', ml: 'വോയ്സ് ഇൻപുട്ട്' },
      'query.start_recording': { en: 'Start Recording', ml: 'റെക്കോർഡിംഗ് ആരംഭിക്കുക' },
      'query.stop_recording': { en: 'Stop Recording', ml: 'റെക്കോർഡിംഗ് നിർത്തുക' },
      
      // Results Page
      'results.title': { en: 'AI Response', ml: 'AI പ്രതികരണം' },
      'results.ai_advice': { en: 'AI Agricultural Advice', ml: 'AI കാർഷിക ഉപദേശം' },
      'results.escalate': { en: 'Escalate to Expert', ml: 'വിദഗ്ദ്ധനിലേക്ക് എസ്കലേറ്റ് ചെയ്യുക' },
      'results.rate_response': { en: 'Rate this response', ml: 'ഈ പ്രതികരണം റേറ്റ് ചെയ്യുക' },
      'results.feedback': { en: 'Additional feedback', ml: 'അധിക ഫീഡ്ബാക്ക്' },
      'results.submit_feedback': { en: 'Submit Feedback', ml: 'ഫീഡ്ബാക്ക് സമർപ്പിക്കുക' },
      
      // Dashboard
      'dashboard.title': { en: 'Your Query History', ml: 'നിങ്ങളുടെ ചോദ്യ ചരിത്രം' },
      'dashboard.recent_queries': { en: 'Recent Queries', ml: 'സമീപകാല ചോദ്യങ്ങൾ' },
      'dashboard.no_queries': { en: 'No queries yet. Start by asking a question!', ml: 'ഇതുവരെ ചോദ്യങ്ങളില്ല. ഒരു ചോദ്യം ചോദിച്ച് ആരംഭിക്കുക!' },
      
      // Common
      'common.loading': { en: 'Loading...', ml: 'ലോഡിംഗ്...' },
      'common.error': { en: 'Error occurred', ml: 'പിശക് സംഭവിച്ചു' },
      'common.success': { en: 'Success', ml: 'വിജയം' },
      'common.cancel': { en: 'Cancel', ml: 'റദ്ദാക്കുക' },
      'common.save': { en: 'Save', ml: 'സേവ് ചെയ്യുക' },
      'common.edit': { en: 'Edit', ml: 'എഡിറ്റ് ചെയ്യുക' },
      'common.delete': { en: 'Delete', ml: 'ഡിലീറ്റ് ചെയ്യുക' },
    };
    
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
