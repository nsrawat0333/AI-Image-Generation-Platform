# 🎨 AI Image Generation App - DALL-E Clone

A full-stack MERN application that generates stunning AI images using OpenAI's DALL-E API. Users can create, share, and explore AI-generated images in a beautiful community showcase.

![AI Image Generator](https://i.ibb.co/p0f27C2/Thumbnail-9.png)

## ✨ Features

### 🎯 Core Features
- **AI Image Generation**: Generate images using OpenAI DALL-E API with custom prompts
- **Community Showcase**: Browse and explore images created by the community
- **Image Search**: Search images by name or prompt
- **Download Images**: Download any generated image to your device
- **Share with Community**: Share your creations with others

### 🚀 Enhanced Features
- **🌓 Dark Mode**: Toggle between light and dark themes with persistent preference
- **📋 Copy Prompt**: One-click copy of image prompts
- **📏 Image Size Options**: Choose between 256x256, 512x512, or 1024x1024 resolutions
- **🎨 Beautiful UI**: Modern, responsive design with smooth animations
- **⚡ Loading Skeletons**: Enhanced UX with skeleton loading states
- **🔔 Toast Notifications**: User-friendly notifications for all actions
- **✅ Form Validation**: Real-time input validation with error messages
- **🛡️ Error Boundary**: Graceful error handling throughout the app

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router DOM** - Navigation
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **OpenAI API** - Image generation
- **Cloudinary** - Image hosting

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB account
- OpenAI API key
- Cloudinary account

### Clone Repository
\`\`\`bash
git clone <your-repo-url>
cd project_ai_mern_image_generation-main
\`\`\`

### Server Setup

1. Navigate to server directory:
\`\`\`bash
cd server
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create `.env` file:
\`\`\`bash
cp .env.example .env
\`\`\`

4. Update `.env` with your credentials:
\`\`\`env
PORT=8080
MONGODB_URL=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
\`\`\`

5. Start server:
\`\`\`bash
npm start
\`\`\`

Server will run on `http://localhost:8080`

### Client Setup

1. Navigate to client directory:
\`\`\`bash
cd client
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. (Optional) Create `.env` file if needed:
\`\`\`bash
cp .env.example .env
\`\`\`

4. Start development server:
\`\`\`bash
npm run dev
\`\`\`

Client will run on `http://localhost:5173`

## 🔑 Getting API Keys

### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste in your `.env` file

### MongoDB Connection String
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" and choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password

### Cloudinary Credentials
1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for free account
3. Find credentials in your dashboard
4. Copy Cloud Name, API Key, and API Secret

## 📱 Usage

### Creating an Image
1. Click "Create" button in header
2. Enter your name
3. Write a descriptive prompt or use "Surprise me" for random prompts
4. Select desired image size (256x256, 512x512, or 1024x1024)
5. Click "Generate" to create your image
6. Click "Share with the Community" to post it

### Browsing Images
1. Visit the home page to see community showcase
2. Use search bar to find specific images
3. Hover over any image to see details
4. Click "Copy Prompt" to copy the prompt
5. Click download icon to save the image

### Dark Mode
- Click the moon/sun icon in the header to toggle dark mode
- Your preference is saved automatically

## 🎨 Screenshots

### Light Mode
- Clean and bright interface
- Easy on the eyes during daytime

### Dark Mode
- Comfortable viewing in low light
- Reduced eye strain

## 🤝 Contributing

This project was created as a learning exercise. Feel free to fork and enhance it!

### Improvement Ideas
- Add user authentication
- Implement image favorites/likes
- Add image categories/tags
- Enable image editing before sharing
- Add pagination for large datasets
- Implement rate limiting
- Add social sharing features

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Credits

- Original tutorial inspiration: [JS Mastery](https://www.jsmastery.pro)
- Enhanced and improved with additional features
- OpenAI for DALL-E API
- Icons and assets from various open-source projects

## ⚠️ Important Notes

- **API Costs**: OpenAI DALL-E API is paid. Monitor your usage to avoid unexpected charges
- **Rate Limits**: Be aware of API rate limits
- **Environment Variables**: Never commit your `.env` file to version control
- **Image Storage**: Cloudinary free tier has storage limits

## 🐛 Known Issues

None at the moment! Report issues if you find any.

## 📧 Contact

For questions or suggestions, feel free to reach out!

---

## 🎬 Demo & Screenshots

This project is a **showcase/portfolio piece** demonstrating:
- Modern React development with Vite
- Full-stack MERN architecture
- API integration patterns
- Responsive UI/UX design
- Dark mode implementation
- Real-time form validation
- Error boundary patterns
- Toast notification system

**Note:** This is a learning project enhanced with modern features. To run locally with full functionality, you'll need to provide your own API credentials (MongoDB, OpenAI, Cloudinary).

---

**Made with ❤️ for learning and portfolio showcase**

*If you found this project helpful, please give it a ⭐️*

**Credits:** 
- Original tutorial inspiration: [JS Mastery](https://www.jsmastery.pro)
- Enhanced with modern features and best practices
