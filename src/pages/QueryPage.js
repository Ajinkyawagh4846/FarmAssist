import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Mic, MicOff, Camera, Upload, MapPin, Leaf, Send, ArrowLeft } from 'lucide-react';

const QueryPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [cropType, setCropType] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [inputMethod, setInputMethod] = useState('text');
  const fileInputRef = useRef(null);

  const cropTypes = [
    { value: 'rice', label: { en: 'Rice', ml: 'നെല്ല്' } },
    { value: 'wheat', label: { en: 'Wheat', ml: 'ഗോതമ്പ്' } },
    { value: 'maize', label: { en: 'Maize', ml: 'ചോളം' } },
    { value: 'sugarcane', label: { en: 'Sugarcane', ml: 'കരിമ്പ്' } },
    { value: 'cotton', label: { en: 'Cotton', ml: 'പരുത്തി' } },
    { value: 'vegetables', label: { en: 'Vegetables', ml: 'പച്ചക്കറികൾ' } },
    { value: 'fruits', label: { en: 'Fruits', ml: 'പഴങ്ങൾ' } },
    { value: 'spices', label: { en: 'Spices', ml: 'സുഗന്ധവ്യഞ്ജനങ്ങൾ' } },
    { value: 'other', label: { en: 'Other', ml: 'മറ്റുള്ളവ' } }
  ];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVoiceRecording = () => {
    if (!isRecording) {
      // Start recording
      setIsRecording(true);
      // TODO: Implement actual voice recording
      console.log('Starting voice recording...');
    } else {
      // Stop recording
      setIsRecording(false);
      // TODO: Process recorded audio
      console.log('Stopping voice recording...');
      // Simulate voice-to-text conversion
      setQuery('My rice plants are showing yellow spots on the leaves. What could be the problem?');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate AI processing
    const queryData = {
      query,
      location,
      cropType,
      image: selectedImage,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };

    // Store in localStorage for demo
    const existingQueries = JSON.parse(localStorage.getItem('farmerQueries') || '[]');
    existingQueries.unshift(queryData);
    localStorage.setItem('farmerQueries', JSON.stringify(existingQueries));

    // Navigate to results page
    navigate('/results', { state: { queryData } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gov-green transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            {t('query.title')}
          </h1>
          <p className="text-gray-600 mt-2">
            Get AI-powered agricultural advice for your farming needs
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Input Method Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose Input Method</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setInputMethod('text')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  inputMethod === 'text'
                    ? 'border-gov-green bg-gov-light-green'
                    : 'border-gray-300 hover:border-gov-green'
                }`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">✍️</span>
                  </div>
                  <h3 className="font-medium">Text Input</h3>
                  <p className="text-sm text-gray-600">Type your question</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setInputMethod('voice')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  inputMethod === 'voice'
                    ? 'border-gov-green bg-gov-light-green'
                    : 'border-gray-300 hover:border-gov-green'
                }`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Mic className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-medium">Voice Input</h3>
                  <p className="text-sm text-gray-600">Speak your question</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setInputMethod('image')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  inputMethod === 'image'
                    ? 'border-gov-green bg-gov-light-green'
                    : 'border-gray-300 hover:border-gov-green'
                }`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Camera className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-medium">Image Upload</h3>
                  <p className="text-sm text-gray-600">Upload crop photos</p>
                </div>
              </button>
            </div>
          </div>

          {/* Query Input Section */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {t('query.enter_question')}
            </h2>

            {/* Text Input */}
            {inputMethod === 'text' && (
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe your agricultural problem or question..."
                className="input-field h-32 resize-none"
                required
              />
            )}

            {/* Voice Input */}
            {inputMethod === 'voice' && (
              <div className="space-y-4">
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleVoiceRecording}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-gov-green hover:bg-green-700 text-white'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                  </button>
                  <p className="mt-2 text-gray-600">
                    {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
                  </p>
                </div>
                {query && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Transcribed Text:
                    </label>
                    <textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="input-field h-24 resize-none"
                      placeholder="Your transcribed text will appear here..."
                    />
                  </div>
                )}
              </div>
            )}

            {/* Image Upload */}
            {inputMethod === 'image' && (
              <div className="space-y-4">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gov-green transition-colors"
                >
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img
                        src={imagePreview}
                        alt="Crop preview"
                        className="max-h-48 mx-auto rounded-lg"
                      />
                      <p className="text-sm text-gray-600">Click to change image</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-gray-900">Upload Crop Image</p>
                        <p className="text-sm text-gray-600">
                          Click to upload or drag and drop your crop photo
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                {selectedImage && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Description (Optional):
                    </label>
                    <textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Describe what you see in the image or any additional details..."
                      className="input-field h-24 resize-none"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Additional Information */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Location */}
            <div className="card">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-2" />
                {t('query.location')}
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your location (e.g., Kottayam, Kerala)"
                className="input-field"
              />
            </div>

            {/* Crop Type */}
            <div className="card">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Leaf className="w-4 h-4 inline mr-2" />
                {t('query.crop_type')}
              </label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="input-field"
              >
                <option value="">Select crop type</option>
                {cropTypes.map((crop) => (
                  <option key={crop.value} value={crop.value}>
                    {crop.label[t('language')]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={!query.trim()}
              className="inline-flex items-center space-x-2 bg-gov-green hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-3 px-8 rounded-lg transition-colors"
            >
              <Send className="w-5 h-5" />
              <span>{t('query.submit')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QueryPage;
