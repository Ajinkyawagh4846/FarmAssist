import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Search, Filter, Calendar, MapPin, Leaf, MessageCircle, Star, Eye, Plus } from 'lucide-react';

const Dashboard = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [queries, setQueries] = useState([]);
  const [filteredQueries, setFilteredQueries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const cropTypes = [
    { value: 'rice', label: { en: 'Rice', ml: 'നെല്ല്' } },
    { value: 'wheat', label: { en: 'Wheat', ml: 'ഗോതമ്പ്' } },
    { value: 'maize', label: { en: 'Maize', ml: 'ചോളം' } },
    { value: 'sugarcane', label: { en: 'Sugarcane', ml: 'കരിമ്പ്' } },
    { value: 'cotton', label: { en: 'Cotton', ml: 'പരുത്തി' } },
    { value: 'vegetables', label: { en: 'Vegetables', ml: 'പച്ചക്കറികൾ' } },
    { value: 'fruits', label: { en: 'Fruits', ml: 'പഴങ്ങൾ' } },
    { value: 'spices', label: { en: 'Spices', ml: 'സുഗന്ധവ്യഞ്ജനങ്ങൾ' } }
  ];

  useEffect(() => {
    // Load queries from localStorage
    const savedQueries = JSON.parse(localStorage.getItem('farmerQueries') || '[]');
    setQueries(savedQueries);
    setFilteredQueries(savedQueries);
  }, []);

  useEffect(() => {
    // Filter queries based on search term and filters
    let filtered = queries;

    if (searchTerm) {
      filtered = filtered.filter(query =>
        query.query.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (query.location && query.location.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (filterCrop) {
      filtered = filtered.filter(query => query.cropType === filterCrop);
    }

    if (filterDate) {
      const filterDateObj = new Date(filterDate);
      filtered = filtered.filter(query => {
        const queryDate = new Date(query.timestamp);
        return queryDate.toDateString() === filterDateObj.toDateString();
      });
    }

    setFilteredQueries(filtered);
  }, [queries, searchTerm, filterCrop, filterDate]);

  const getCropLabel = (cropType) => {
    const crop = cropTypes.find(c => c.value === cropType);
    return crop ? crop.label[t('language')] : cropType;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'escalated': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'resolved': return { en: 'Resolved', ml: 'പരിഹരിച്ചു' };
      case 'pending': return { en: 'Pending', ml: 'താമസിക്കുന്നു' };
      case 'escalated': return { en: 'Escalated', ml: 'എസ്കലേറ്റ് ചെയ്തു' };
      default: return { en: 'Unknown', ml: 'അജ്ഞാതം' };
    }
  };

  const handleViewQuery = (query) => {
    navigate('/results', { state: { queryData: query } });
  };

  const handleNewQuery = () => {
    navigate('/query');
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterCrop('');
    setFilterDate('');
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('dashboard.title')}
          </h1>
          <p className="text-gray-600 mt-2">
            Track your agricultural queries and AI responses
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Queries</p>
                <p className="text-2xl font-bold text-gray-900">{queries.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-gray-900">
                  {queries.filter(q => q.status === 'resolved').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-full">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">
                  {queries.filter(q => {
                    const queryDate = new Date(q.timestamp);
                    const now = new Date();
                    return queryDate.getMonth() === now.getMonth() && 
                           queryDate.getFullYear() === now.getFullYear();
                  }).length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <Leaf className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Crop Types</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(queries.map(q => q.cropType)).size}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search queries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 text-gray-600 hover:text-gov-green transition-colors"
              >
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </button>
              
              <button
                onClick={handleNewQuery}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>New Query</span>
              </button>
            </div>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Crop Type
                  </label>
                  <select
                    value={filterCrop}
                    onChange={(e) => setFilterCrop(e.target.value)}
                    className="input-field"
                  >
                    <option value="">All Crops</option>
                    {cropTypes.map((crop) => (
                      <option key={crop.value} value={crop.value}>
                        {crop.label[t('language')]}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="input-field"
                  />
                </div>
                
                <div className="flex items-end">
                  <button
                    onClick={clearFilters}
                    className="btn-secondary w-full"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Queries List */}
        <div className="space-y-6">
          {filteredQueries.length === 0 ? (
            <div className="card text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {queries.length === 0 ? t('dashboard.no_queries') : 'No queries match your filters'}
              </h3>
              <p className="text-gray-600 mb-6">
                {queries.length === 0 
                  ? 'Start by asking your first agricultural question!'
                  : 'Try adjusting your search or filter criteria.'
                }
              </p>
              {queries.length === 0 && (
                <button
                  onClick={handleNewQuery}
                  className="btn-primary"
                >
                  Ask Your First Question
                </button>
              )}
            </div>
          ) : (
            filteredQueries.map((query) => (
              <div key={query.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                        {query.query}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(query.status || 'pending')}`}>
                        {getStatusText(query.status || 'pending')[t('language')]}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                      {query.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{query.location}</span>
                        </div>
                      )}
                      {query.cropType && (
                        <div className="flex items-center space-x-1">
                          <Leaf className="w-4 h-4" />
                          <span>{getCropLabel(query.cropType)}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(query.timestamp)}</span>
                      </div>
                    </div>
                    
                    {query.aiResponse && (
                      <p className="text-gray-700 text-sm line-clamp-2">
                        {query.aiResponse.substring(0, 150)}...
                      </p>
                    )}
                  </div>
                  
                  <div className="ml-4 flex items-center space-x-2">
                    <button
                      onClick={() => handleViewQuery(query)}
                      className="btn-secondary flex items-center space-x-1"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination (if needed) */}
        {filteredQueries.length > 10 && (
          <div className="mt-8 flex justify-center">
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700">
                Previous
              </button>
              <span className="px-3 py-2 text-sm text-gray-700">1 of 1</span>
              <button className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
