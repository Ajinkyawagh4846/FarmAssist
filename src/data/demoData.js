// Demo data for the AI-Based Farmer Query Support and Advisory System

export const demoQueries = [
  {
    id: 1,
    query: "My rice plants are showing yellow spots on the leaves. What could be the problem?",
    location: "Kottayam, Kerala",
    cropType: "rice",
    timestamp: "2024-01-15T10:30:00Z",
    status: "resolved",
    aiResponse: "Based on your description, this appears to be Brown Spot Disease. Apply Propiconazole (0.1%) immediately and ensure proper drainage.",
    confidence: 85,
    severity: "Medium",
    urgency: "Within 3-5 days"
  },
  {
    id: 2,
    query: "When should I apply fertilizer to my wheat crop?",
    location: "Thrissur, Kerala",
    cropType: "wheat",
    timestamp: "2024-01-14T14:20:00Z",
    status: "resolved",
    aiResponse: "For wheat, apply nitrogen fertilizer in three splits: 1/3 at sowing, 1/3 at tillering, and 1/3 at flowering stage.",
    confidence: 92,
    severity: "Low",
    urgency: "Within 1 week"
  },
  {
    id: 3,
    query: "My tomato plants have white powdery substance on leaves",
    location: "Kochi, Kerala",
    cropType: "vegetables",
    timestamp: "2024-01-13T09:15:00Z",
    status: "escalated",
    aiResponse: "This appears to be Powdery Mildew. Apply sulfur-based fungicide and improve air circulation around plants.",
    confidence: 88,
    severity: "High",
    urgency: "Immediate"
  }
];

export const demoAdvisories = [
  {
    id: 1,
    type: "weather",
    title: { en: "Heavy Rainfall Alert", ml: "കനത്ത മഴ അലേർട്ട്" },
    description: { en: "Heavy rainfall expected in next 48 hours. Avoid field work.", ml: "അടുത്ത 48 മണിക്കൂറിനുള്ളിൽ കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു. വയൽ ജോലി ഒഴിവാക്കുക." },
    date: "2024-01-15",
    severity: "high",
    icon: "AlertTriangle"
  },
  {
    id: 2,
    type: "pest",
    title: { en: "Pest Advisory - Rice", ml: "കീട ഉപദേശം - നെല്ല്" },
    description: { en: "Brown plant hopper infestation reported in nearby areas.", ml: "അയൽ പ്രദേശങ്ങളിൽ ബ്രൗൺ പ്ലാന്റ് ഹോപ്പർ ബാധ റിപ്പോർട്ട് ചെയ്തിരിക്കുന്നു." },
    date: "2024-01-14",
    severity: "medium",
    icon: "TrendingUp"
  },
  {
    id: 3,
    type: "scheme",
    title: { en: "PM-KISAN Scheme Update", ml: "പിഎം-കിസാൻ പദ്ധതി അപ്ഡേറ്റ്" },
    description: { en: "New installment of ₹2000 released for eligible farmers.", ml: "യോഗ്യരായ കർഷകർക്ക് ₹2000 ന്റെ പുതിയ ഇൻസ്റ്റാൾമെന്റ് പുറത്തിറക്കി." },
    date: "2024-01-13",
    severity: "low",
    icon: "Building"
  }
];

export const cropTypes = [
  { value: "rice", label: { en: "Rice", ml: "നെല്ല്" }, icon: "🌾" },
  { value: "wheat", label: { en: "Wheat", ml: "ഗോതമ്പ്" }, icon: "🌾" },
  { value: "maize", label: { en: "Maize", ml: "ചോളം" }, icon: "🌽" },
  { value: "sugarcane", label: { en: "Sugarcane", ml: "കരിമ്പ്" }, icon: "🎋" },
  { value: "cotton", label: { en: "Cotton", ml: "പരുത്തി" }, icon: "🧵" },
  { value: "vegetables", label: { en: "Vegetables", ml: "പച്ചക്കറികൾ" }, icon: "🥬" },
  { value: "fruits", label: { en: "Fruits", ml: "പഴങ്ങൾ" }, icon: "🍎" },
  { value: "spices", label: { en: "Spices", ml: "സുഗന്ധവ്യഞ്ജനങ്ങൾ" }, icon: "🌶️" }
];

export const locations = [
  "Kottayam, Kerala",
  "Thrissur, Kerala", 
  "Kochi, Kerala",
  "Thiruvananthapuram, Kerala",
  "Kozhikode, Kerala",
  "Palakkad, Kerala",
  "Malappuram, Kerala",
  "Kannur, Kerala"
];

export const aiResponses = {
  rice: {
    diseases: {
      "brown_spot": {
        title: "Brown Spot Disease",
        symptoms: "Small, oval to circular spots on leaves with yellow to brown coloration",
        treatment: "Apply Propiconazole (0.1%) or Carbendazim (0.1%)",
        prevention: "Use disease-resistant varieties, maintain proper drainage, avoid excessive nitrogen"
      },
      "blast": {
        title: "Rice Blast",
        symptoms: "Diamond-shaped lesions on leaves, nodes, and panicles",
        treatment: "Apply Tricyclazole (0.1%) or Azoxystrobin (0.1%)",
        prevention: "Avoid excessive nitrogen, maintain proper spacing, use resistant varieties"
      }
    },
    pests: {
      "brown_plant_hopper": {
        title: "Brown Plant Hopper",
        symptoms: "Yellowing of leaves, stunted growth, honeydew secretion",
        treatment: "Apply Imidacloprid (0.05%) or Thiamethoxam (0.05%)",
        prevention: "Maintain proper water level, avoid excessive nitrogen, use resistant varieties"
      }
    }
  },
  wheat: {
    diseases: {
      "rust": {
        title: "Wheat Rust",
        symptoms: "Orange to brown pustules on leaves and stems",
        treatment: "Apply Tebuconazole (0.1%) or Propiconazole (0.1%)",
        prevention: "Use rust-resistant varieties, practice crop rotation, maintain proper spacing"
      }
    }
  }
};

export const governmentSchemes = [
  {
    name: "PM-KISAN",
    description: "Direct income support of ₹6000 per year to farmer families",
    eligibility: "Small and marginal farmer families",
    benefits: "₹2000 per installment (3 installments per year)"
  },
  {
    name: "Soil Health Card Scheme",
    description: "Issue of soil health cards to farmers",
    eligibility: "All farmers",
    benefits: "Free soil testing and recommendations"
  },
  {
    name: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance scheme for farmers",
    eligibility: "All farmers",
    benefits: "Insurance coverage for crop losses due to natural calamities"
  }
];
