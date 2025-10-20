# 🎨 AI Image Generation Platform

[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](./LICENSE)

> A modern, full-stack MERN application for AI-powered image generation using OpenAI's DALL-E API. Built with React, Node.js, Express, and MongoDB, featuring dark mode, real-time notifications, and a beautiful responsive UI.

**Developed by:** Neeraj Singh Rawat  
**GitHub:** [@nsrawat0333](https://github.com/nsrawat0333)

---

## ✨ Features

### 🎯 Core Features
- **AI Image Generation** - Generate stunning images using OpenAI's DALL-E API with custom prompts
- **Community Showcase** - Browse and explore images created by the community
- **Smart Search** - Search images by creator name or prompt keywords
- **Image Management** - Download and share generated images with the community

### 🚀 Enhanced Features (My Improvements)
- **🌓 Dark Mode** - Beautiful dark/light theme toggle with persistent user preference
- **🔔 Toast Notifications** - Modern notification system replacing traditional alerts
- **📏 Multiple Image Sizes** - Choose between 256x256, 512x512, or 1024x1024 resolutions
- **📋 Copy Prompt** - One-click prompt copying for easy reuse
- **⚡ Loading Skeletons** - Enhanced UX with animated loading states
- **✅ Form Validation** - Real-time input validation with helpful error messages
- **🛡️ Error Boundaries** - Graceful error handling to prevent app crashes
- **🎨 Smooth Animations** - Polished UI with transitions and hover effects
- **📱 Fully Responsive** - Optimized for all device sizes

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **React Hot Toast** - Beautiful notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **OpenAI API** - DALL-E image generation
- **Cloudinary** - Image hosting and management

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier available)
- OpenAI API key
- Cloudinary account

### 1. Clone the Repository
```bash
git clone https://github.com/nsrawat0333/AI-Image-Generation-Platform.git
cd AI-Image-Generation-Platform
```

### 2. Server Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Add your credentials to .env file:
# PORT=8080
# MONGODB_URL=your_mongodb_connection_string
# OPENAI_API_KEY=your_openai_api_key
# CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
# CLOUDINARY_API_KEY=your_cloudinary_api_key
# CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Start the server
npm start
```

Server will run on `http://localhost:8080`

### 3. Client Setup

```bash
# Navigate to client directory (from project root)
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Client will run on `http://localhost:5173`

---

## 🔑 Getting API Credentials

### MongoDB Atlas (Free)
1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free M0 cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for testing)
5. Get your connection string

### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and save it securely

### Cloudinary
1. Visit [Cloudinary](https://cloudinary.com/)
2. Sign up for free account
3. Find your credentials in the dashboard
4. Copy Cloud Name, API Key, and API Secret

---

## 🎯 Usage

### Creating an Image
1. Click the **"Create"** button in the header
2. Enter your name
3. Write a descriptive prompt or click **"Surprise me"** for inspiration
4. Select your desired image size (256x256, 512x512, or 1024x1024)
5. Click **"Generate"** to create your image
6. Review your creation and click **"Share with the Community"** to post it

### Exploring Images
1. Visit the home page to see the community showcase
2. Use the search bar to find specific images by name or prompt
3. Hover over any image to see details and options
4. Click **"Copy Prompt"** to reuse interesting prompts
5. Click the download icon to save images

### Dark Mode
- Toggle between light and dark themes using the sun/moon icon in the header
- Your preference is automatically saved for future visits

---

## 📁 Project Structure

```
AI-Image-Generation-Platform/
├── client/                  # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context (Theme)
│   │   ├── page/           # Page components
│   │   ├── assets/         # Images and icons
│   │   └── utils/          # Helper functions
│   └── package.json
│
├── server/                  # Backend Node.js application
│   ├── mongodb/            # Database configuration
│   │   └── models/         # Mongoose schemas
│   ├── routes/             # API routes
│   └── package.json
│
├── CHANGELOG.md            # Version history
├── LICENSE                 # MIT License
└── README.md              # This file
```

---

## 🎨 Screenshots

### Light Mode - Home Page
Browse through community-generated images in a clean, bright interface.

### Dark Mode - Create Page
Generate images in a comfortable dark theme with form validation.

### Features Showcase
- Toast notifications for user feedback
- Loading skeletons for better UX
- Responsive design for all devices

*(Add actual screenshots here)*

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- **OpenAI** for the incredible DALL-E API
- **MongoDB** for database hosting
- **Cloudinary** for image storage
- **React** and **Vite** communities for amazing tools
- Inspired by various AI image generation platforms

---

## 📧 Contact

**Neeraj Singh Rawat**
- GitHub: [@nsrawat0333](https://github.com/nsrawat0333)
- Project Link: [https://github.com/nsrawat0333/AI-Image-Generation-Platform](https://github.com/nsrawat0333/AI-Image-Generation-Platform)

---

## ⚠️ Important Notes

- **API Costs**: OpenAI DALL-E API is paid. Monitor your usage to avoid unexpected charges.
- **Rate Limits**: Be aware of API rate limits and plan accordingly.
- **Environment Variables**: Never commit `.env` files to version control.
- **Security**: Keep your API keys secure and rotate them regularly.
- **Storage Limits**: Cloudinary free tier has storage and bandwidth limits.

---

**Made with ❤️ by Neeraj Singh Rawat**

*If you found this project helpful, please give it a ⭐️ on GitHub!*
