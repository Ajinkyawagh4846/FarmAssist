# AI-Based Farmer Query Support and Advisory System

A comprehensive web application prototype for the Smart India Hackathon project that provides AI-powered agricultural advisory services to farmers in Kerala, India.

## 🌾 Features

### Core Functionality
- **Multilingual Support**: Full Malayalam and English language support with seamless toggling
- **Query Handling**: Multiple input methods (text, voice, image upload)
- **AI Response Display**: Intelligent agricultural advice with confidence scoring
- **Escalation System**: Option to escalate complex queries to local agriculture officers
- **Feedback Mechanism**: User rating and feedback system for continuous improvement
- **Query History**: Dashboard to track past queries and responses

### Technical Features
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Government Portal Style**: Professional, trustworthy UI design
- **Real-time Updates**: Weather alerts and agricultural advisories
- **Image Analysis**: Crop disease and pest identification through image upload
- **Voice Recognition**: Speech-to-text functionality for voice queries

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-farmer-advisory-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   └── Header.js              # Navigation and language toggle
├── contexts/
│   └── LanguageContext.js     # Multilingual support
├── pages/
│   ├── HomePage.js           # Landing page with hero section
│   ├── QueryPage.js          # Query submission interface
│   ├── ResultsPage.js        # AI response display
│   └── Dashboard.js          # User query history
├── App.js                    # Main application component
├── index.js                  # Application entry point
└── index.css                 # Global styles and Tailwind imports
```

## 🎨 Design System

### Color Palette
- **Government Blue**: `#1e40af` - Primary navigation and headers
- **Government Green**: `#059669` - Primary actions and success states
- **Government Orange**: `#ea580c` - Alerts and warnings
- **Government Saffron**: `#f97316` - Indian flag representation

### Typography
- **Primary Font**: Inter (English)
- **Malayalam Font**: Noto Sans Malayalam
- **Responsive scaling**: Mobile-first typography system

## 🔧 Configuration

### Language Support
The application supports dynamic language switching between English and Malayalam. All text content is managed through the `LanguageContext` provider.

### AI Integration Points
The following components are ready for AI API integration:

1. **Query Processing** (`QueryPage.js`)
   - Voice-to-text conversion
   - Image analysis for crop diseases
   - Natural language processing

2. **Response Generation** (`ResultsPage.js`)
   - AI-powered agricultural advice
   - Confidence scoring
   - Severity assessment

3. **Data Storage**
   - Local storage for demo purposes
   - Ready for backend integration

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security Considerations

- Input validation on all forms
- File upload restrictions (images only)
- XSS protection through React's built-in sanitization
- CSRF protection ready for backend integration

## 📊 Performance

- Lazy loading for images
- Optimized bundle size
- Efficient re-rendering with React hooks
- Tailwind CSS for minimal CSS footprint

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🚀 Deployment

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=your_api_endpoint
REACT_APP_AI_SERVICE_URL=your_ai_service_endpoint
REACT_APP_GOOGLE_MAPS_API_KEY=your_maps_api_key
```

### Build and Deploy
```bash
npm run build
# Deploy the 'build' folder to your hosting service
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is developed for the Smart India Hackathon and is intended for educational and demonstration purposes.

## 🆘 Support

For technical support or questions:
- Email: ajinkyawagh2005@gmail.com
- Linkedin: https://www.linkedin.com/in/ajinkya-wagh-a201212b8/
- Mobile: +91-8856875336

## 🎯 Future Enhancements

- [ ] Real AI API integration
- [ ] Advanced image analysis
- [ ] Weather data integration
- [ ] SMS notifications
- [ ] Offline functionality
- [ ] Progressive Web App (PWA) features
- [ ] Multi-language support for other Indian languages

---

**Developed for Smart India Hackathon 2024**  
*Empowering farmers with AI-driven agricultural solutions*
