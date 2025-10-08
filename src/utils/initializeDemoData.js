// Utility function to initialize the application with demo data
import { demoQueries } from '../data/demoData';

export const initializeDemoData = () => {
  // Check if demo data already exists
  const existingQueries = localStorage.getItem('farmerQueries');
  
  if (!existingQueries || JSON.parse(existingQueries).length === 0) {
    // Initialize with demo queries
    localStorage.setItem('farmerQueries', JSON.stringify(demoQueries));
    
    // Initialize feedback storage
    localStorage.setItem('queryFeedback', JSON.stringify([]));
    
    console.log('Demo data initialized successfully');
  }
};

export const clearDemoData = () => {
  localStorage.removeItem('farmerQueries');
  localStorage.removeItem('queryFeedback');
  console.log('Demo data cleared');
};

export const exportData = () => {
  const queries = JSON.parse(localStorage.getItem('farmerQueries') || '[]');
  const feedback = JSON.parse(localStorage.getItem('queryFeedback') || '[]');
  
  const data = {
    queries,
    feedback,
    exportDate: new Date().toISOString()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = 'farmer-queries-data.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
