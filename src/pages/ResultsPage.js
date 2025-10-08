import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, Star, ThumbsUp, ThumbsDown, MessageCircle, User, Phone, Mail, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const ResultsPage = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

  const queryData = location.state?.queryData;

  // Simulate AI response based on query
  const getAIResponse = (query, cropType, location) => {
    const responses = {
      rice: {
        title: "Rice Disease Management",
        content: "Based on your description of yellow spots on rice leaves, this appears to be a case of **Brown Spot Disease** (Bipolaris oryzae). Here's what you need to know:\n\n**Symptoms:**\n- Small, oval to circular spots on leaves\n- Yellow to brown coloration\n- Spots may coalesce to form larger lesions\n\n**Management:**\n1. **Immediate Action:** Remove infected plant debris from the field\n2. **Fungicide Application:** Apply Propiconazole (0.1%) or Carbendazim (0.1%)\n3. **Cultural Practices:**\n   - Ensure proper drainage\n   - Avoid excessive nitrogen application\n   - Practice crop rotation\n\n**Prevention:**\n- Use disease-resistant varieties\n- Maintain proper field hygiene\n- Monitor weather conditions (high humidity favors disease)\n\n**Next Steps:**\n- Apply recommended fungicide within 3-5 days\n- Monitor other plants for similar symptoms\n- Contact local agriculture officer if symptoms persist",
        confidence: 85,
        severity: "Medium",
        urgency: "Within 3-5 days"
      },
      wheat: {
        title: "Wheat Rust Management",
        content: "Your wheat crop shows signs of **Leaf Rust** (Puccinia triticina). This is a common fungal disease that can significantly reduce yield.\n\n**Immediate Treatment:**\n1. Apply Tebuconazole (0.1%) immediately\n2. Repeat after 15 days if needed\n3. Monitor for 2-3 weeks\n\n**Long-term Management:**\n- Use rust-resistant varieties\n- Practice proper crop rotation\n- Maintain optimal plant spacing",
        confidence: 90,
        severity: "High",
        urgency: "Immediate"
      },
      default: {
        title: "General Agricultural Advisory",
        content: "Thank you for your query. Based on the information provided, here are some general recommendations:\n\n**General Plant Health:**\n1. Ensure proper soil drainage\n2. Maintain balanced nutrition\n3. Monitor for pests and diseases regularly\n4. Follow integrated pest management practices\n\n**Weather Considerations:**\n- Monitor local weather forecasts\n- Adjust irrigation based on rainfall\n- Protect crops during extreme weather\n\n**Professional Consultation:**\nFor specific diagnosis and treatment, consider consulting with local agriculture officers or plant pathologists.",
        confidence: 75,
        severity: "Low",
        urgency: "Within 1 week"
      }
    };

    return responses[cropType] || responses.default;
  };

  const aiResponse = queryData ? getAIResponse(queryData.query, queryData.cropType, queryData.location) : {
    title: "AI Agricultural Advice",
    content: "No specific query data available. Please submit a new query.",
    confidence: 0,
    severity: "Unknown",
    urgency: "N/A"
  };

  const handleRating = (value) => {
    setRating(value);
    setShowFeedback(true);
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingFeedback(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Store feedback in localStorage
    const feedbackData = {
      queryId: queryData?.id,
      rating,
      feedback,
      timestamp: new Date().toISOString()
    };
    
    const existingFeedback = JSON.parse(localStorage.getItem('queryFeedback') || '[]');
    existingFeedback.push(feedbackData);
    localStorage.setItem('queryFeedback', JSON.stringify(existingFeedback));
    
    setIsSubmittingFeedback(false);
    setShowFeedback(false);
    setRating(0);
    setFeedback('');
    
    alert('Thank you for your feedback!');
  };

  const handleEscalate = () => {
    // Simulate escalation to local agriculture officer
    alert('Your query has been escalated to the local agriculture officer. You will receive a call within 24 hours.');
  };

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getUrgencyIcon = (urgency) => {
    if (urgency.toLowerCase().includes('immediate')) {
      return <AlertTriangle className="w-5 h-5 text-red-600" />;
    } else if (urgency.toLowerCase().includes('days')) {
      return <Clock className="w-5 h-5 text-orange-600" />;
    } else {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
  };

  if (!queryData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Query Data</h1>
          <p className="text-gray-600 mb-6">Please submit a query first.</p>
          <button
            onClick={() => navigate('/query')}
            className="btn-primary"
          >
            Submit Query
          </button>
        </div>
      </div>
    );
  }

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
            {t('results.title')}
          </h1>
        </div>

        {/* Query Summary */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Query</h2>
          <div className="space-y-3">
            <p className="text-gray-700"><strong>Question:</strong> {queryData.query}</p>
            {queryData.location && (
              <p className="text-gray-700"><strong>Location:</strong> {queryData.location}</p>
            )}
            {queryData.cropType && (
              <p className="text-gray-700"><strong>Crop Type:</strong> {queryData.cropType}</p>
            )}
            <p className="text-gray-700"><strong>Submitted:</strong> {new Date(queryData.timestamp).toLocaleString()}</p>
          </div>
        </div>

        {/* AI Response */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {t('results.ai_advice')}
            </h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Confidence:</span>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(aiResponse.confidence / 20)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  {aiResponse.confidence}%
                </span>
              </div>
            </div>
          </div>

          {/* Severity and Urgency */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Severity:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(aiResponse.severity)}`}>
                {aiResponse.severity}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Action Required:</span>
              <div className="flex items-center space-x-2">
                {getUrgencyIcon(aiResponse.urgency)}
                <span className="text-sm text-gray-700">{aiResponse.urgency}</span>
              </div>
            </div>
          </div>

          {/* Response Content */}
          <div className="prose max-w-none">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{aiResponse.title}</h3>
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {aiResponse.content}
            </div>
          </div>
        </div>

        {/* Escalation Option */}
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need More Help?</h3>
          <p className="text-gray-600 mb-4">
            If you need more detailed assistance or the AI response doesn't fully address your concern, 
            you can escalate your query to a local agriculture officer.
          </p>
          <button
            onClick={handleEscalate}
            className="btn-secondary flex items-center space-x-2"
          >
            <User className="w-5 h-5" />
            <span>{t('results.escalate')}</span>
          </button>
        </div>

        {/* Feedback Section */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('results.rate_response')}
          </h3>
          
          {!showFeedback ? (
            <div className="space-y-4">
              <p className="text-gray-600">
                How helpful was this AI response for your agricultural query?
              </p>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleRating(value)}
                    className={`p-2 rounded-lg transition-colors ${
                      rating >= value
                        ? 'text-yellow-400 hover:text-yellow-500'
                        : 'text-gray-300 hover:text-yellow-400'
                    }`}
                  >
                    <Star className="w-6 h-6" />
                  </button>
                ))}
                <span className="text-sm text-gray-600 ml-2">
                  {rating > 0 && `${rating} out of 5`}
                </span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('results.feedback')}
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Please share any additional comments or suggestions..."
                  className="input-field h-24 resize-none"
                />
              </div>
              <div className="flex items-center space-x-4">
                <button
                  type="submit"
                  disabled={isSubmittingFeedback}
                  className="btn-primary flex items-center space-x-2"
                >
                  {isSubmittingFeedback ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>{t('results.submit_feedback')}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFeedback(false)}
                  className="btn-secondary"
                >
                  {t('common.cancel')}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Contact Information */}
        <div className="mt-8 p-6 bg-gov-light-green rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Support</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-gov-green" />
              <span>Helpline: 1800-XXX-XXXX</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gov-green" />
              <span>Email: support@krishisahayi.gov.in</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-4 h-4 text-gov-green" />
              <span>WhatsApp: +91-XXXXX-XXXXX</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
