# 📈 Signalist - Stock Market Intelligence Platform

<div align="center">
  <img src="public/assets/icons/logo.svg" alt="Signalist Logo" width="120" height="120">
  
  **Transform your investment strategy with real-time market insights and intelligent stock analysis**
  
  [![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?style=for-the-badge&logo=vercel)](https://signalist-stock-market-app.vercel.app)
  
  [![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
  [![TradingView](https://img.shields.io/badge/TradingView-Widgets-orange?style=for-the-badge)](https://www.tradingview.com/)
</div>

## 🌟 Overview

Signalist is a comprehensive stock market intelligence platform that empowers investors with real-time market data, advanced analytics, and personalized insights. Built with modern web technologies, it provides a seamless experience for tracking, analyzing, and managing your investment portfolio.

## ✨ Key Features

### 🔐 **Secure Authentication**
- Email/password authentication with Better Auth
- Email verification system
- Secure session management
- User profile management

![Sign Up](public/readme/sign-up.png)
![Log In](public/readme/log-in.png)

### 📊 **Real-Time Market Data**
- Live stock prices and market indicators
- Interactive TradingView charts and widgets
- Technical analysis tools
- Company financials and fundamentals

![Dashboard](public/readme/dashboard.png)

### 🔍 **Advanced Stock Search**
- Intelligent stock symbol search
- Real-time search suggestions
- Company information lookup
- Market data integration via Finnhub API

![Stock Search](public/readme/stock-search.png)

### 📈 **Detailed Stock Analysis**
- Comprehensive stock details pages
- Multiple chart types (candlestick, baseline, technical analysis)
- Company profile and financial metrics
- Performance indicators and ratios

![Stock Details](public/readme/stock-details.png)

### 📋 **Personal Watchlist**
- Add/remove stocks from watchlist
- Organized table view of saved stocks
- Real-time price updates
- Portfolio tracking capabilities

![Watchlist](public/readme/watchlist.png)

### 📧 **Daily Market Summaries**
- Automated daily news summaries
- Email notifications with market insights
- Background job processing with Inngest
- Personalized content based on watchlist

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 15.5.2** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **ShadCN UI** - Accessible component primitives
- **Lucide React** - Beautiful icons

### **Backend & Database**
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Better Auth** - Authentication solution
- **Inngest** - Background job processing

### **External APIs**
- **Finnhub API** - Stock market data
- **TradingView Widgets** - Interactive charts
- **Nodemailer** - Email services

### **UI Components**
- **Sonner** - Toast notifications
- **React Hook Form** - Form management
- **CMDK** - Command palette interface

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB database
- Finnhub API key
- Email service credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/amaan-ur-raheman/signalist-stock-market-app.git
   cd signalist-stock-market-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=your_mongodb_connection_string
   
   # Authentication
   BETTER_AUTH_SECRET=your_auth_secret
   BETTER_AUTH_URL=http://localhost:3000
   
   # APIs
   FINNHUB_API_KEY=your_finnhub_api_key
   
   # Email Service
   EMAIL_HOST=your_email_host
   EMAIL_PORT=587
   EMAIL_USER=your_email_user
   EMAIL_PASS=your_email_password
   
   # Inngest
   INNGEST_EVENT_KEY=your_inngest_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
signalist-stock-web-app/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (root)/            # Main application pages
│   └── api/               # API routes
├── components/            # Reusable UI components
├── database/              # Database models and connection
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions and configurations
│   ├── actions/           # Server actions
│   ├── better-auth/       # Authentication setup
│   ├── inngest/           # Background jobs
│   └── nodemailer/        # Email services
├── middleware/            # Next.js middleware
└── public/                # Static assets
```

## 🔧 Configuration

### Database Models
- **User**: User authentication and profile data
- **WatchList**: User's saved stocks and preferences

### API Integration
- **Finnhub**: Real-time stock data, company information, and market news
- **TradingView**: Interactive charts and technical analysis widgets

### Background Jobs
- Daily news summary generation
- Email notification system
- Data synchronization tasks

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [TradingView](https://www.tradingview.com/) for providing excellent charting widgets
- [Finnhub](https://finnhub.io/) for comprehensive stock market data
- [Vercel](https://vercel.com/) for seamless deployment platform
- [MongoDB](https://www.mongodb.com/) for reliable database services


---

<div align="center">
  <p>Built with ❤️ by <a href="https://github.com/amaan-ur-raheman">Amaan Ur Raheman</a></p>
  <p>⭐ Star this repository if you found it helpful!</p>
</div>
