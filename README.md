<div align="center">

<img src="public/app_logo.png" alt="DuckBuck" width="200" style="filter: drop-shadow(0 0 10px rgba(255, 165, 0, 0.7));" />

# <span style="background: linear-gradient(90deg, #FDBA74, #FFB443); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">🦆 DuckBuck</span>

#### *The Next Generation Voice Communication Platform*

<p align="center">
  <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-18-%2361DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=20232A" alt="React 18"/></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-%23007ACC?style=for-the-badge&logo=typescript&logoColor=white&labelColor=20232A" alt="TypeScript 5"/></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-3-%2338B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white&labelColor=20232A" alt="Tailwind 3"/></a>
  <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer-Motion-%230055FF?style=for-the-badge&logo=framer&logoColor=white&labelColor=20232A" alt="Framer Motion"/></a>
  <a href="https://spline.design/"><img src="https://img.shields.io/badge/Spline-3D-%23FF0066?style=for-the-badge&logo=spline&logoColor=white&labelColor=20232A" alt="Spline 3D"/></a>
</p>

<div align="center">
  <table>
    <tr>
      <td align="center"><a href="#✨-features">✨ Features</a></td>
      <td align="center"><a href="#🚀-demo">🚀 Demo</a></td>
      <td align="center"><a href="#🛠️-installation">🛠️ Installation</a></td>
      <td align="center"><a href="#🎮-usage">🎮 Usage</a></td>
      <td align="center"><a href="#🎨-tech-stack">🎨 Tech Stack</a></td>
    </tr>
  </table>
</div>

<p align="center">
  <img src="public/preview.gif" alt="DuckBuck Preview" width="600" style="border-radius: 10px; box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);"/>
</p>

</div>

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎙️ **Real-Time Voice Messaging**
- ⚡ Instant voice communication across the globe
- 🔊 Crystal-clear audio quality
- 📡 Low-latency transmission

</td>
<td width="50%">

### 🌍 **Global Connectivity**
- 🌐 Connect with anyone, anywhere
- 💬 No language barriers
- 📱 Seamless cross-platform experience

</td>
</tr>
<tr>
<td width="50%">

### 🎯 **Modern UI/UX**
- 🎭 Beautiful 3D animations with Spline
- ✨ Smooth transitions with Framer Motion
- 📱 Responsive design for all devices
- 🌊 Interactive wave background effects

</td>
<td width="50%">

### 🛡️ **Performance & Security**
- 📊 Optimized for low bandwidth
- 🔒 End-to-end encryption
- 🔐 Secure user authentication
- 📜 GDPR compliant

</td>
</tr>
</table>

## 🚀 Demo

<div align="center">
  <a href="https://duckbuck.app">
    <img src="public/app_logo.png" alt="DuckBuck" width="100" style="filter: drop-shadow(0 0 5px rgba(255, 165, 0, 0.5));" />
    <p>Experience DuckBuck live at: <strong>https://duckbuck.app</strong></p>
  </a>
</div>

## 🛠️ Installation

<details>
<summary><strong>📋 Environment Setup</strong></summary>

### Firebase Configuration

This project uses Firebase for hosting and analytics. For security reasons, Firebase configuration is stored in environment variables.

1. Create a `.env` file in the root directory by copying `.env.example`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Firebase project details in the `.env` file:
   ```
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

> **IMPORTANT**: Never commit `.env` files to version control. They are automatically excluded via `.gitignore`.

</details>

<details>
<summary><strong>🚀 Development Setup</strong></summary>

```bash
# Clone the repository
git clone https://github.com/DuckBuck-Studios/DuckBuck-Web.git

# Navigate to project directory
cd DuckBuck-Web

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build:prod
```

### Deploying to Firebase

1. Make sure you're logged in to Firebase:
   ```bash
   npm run firebase:login
   ```

2. Deploy to Firebase:
   ```bash
   npm run deploy
   ```

</details>

## 🎮 Usage

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="public/app_logo.png" width="60" /><br />
        <strong>Visit the Website</strong><br />
        Experience stunning 3D animations
      </td>
      <td align="center">
        <img src="public/app_logo.png" width="60" /><br />
        <strong>Explore Features</strong><br />
        Interactive demos & testimonials
      </td>
      <td align="center">
        <img src="public/app_logo.png" width="60" /><br />
        <strong>Stay Connected</strong><br />
        Join our vibrant community
      </td>
    </tr>
  </table>
</div>

## 🎨 Tech Stack

<div align="center">
  <table>
  <tr>
    <th>Frontend</th>
    <th>Development Tools</th>
  </tr>
  <tr>
    <td>
      <ul>
        <li>⚛️ <strong>React 18</strong> - Modern UI development</li>
        <li>📘 <strong>TypeScript</strong> - Type-safe code</li>
        <li>🎨 <strong>Tailwind CSS</strong> - Utility-first styling</li>
        <li>🎬 <strong>Framer Motion</strong> - Smooth animations</li>
        <li>🎮 <strong>Spline</strong> - 3D elements and interactions</li>
      </ul>
    </td>
    <td>
      <ul>
        <li>⚡ <strong>Vite</strong> - Next-gen frontend tooling</li>
        <li>📦 <strong>npm</strong> - Package management</li>
        <li>🧪 <strong>Testing Library</strong> - Component testing</li>
        <li>📝 <strong>ESLint</strong> - Code quality</li>
        <li>🎯 <strong>Prettier</strong> - Code formatting</li>
      </ul>
    </td>
  </tr>
  </table>
</div>

## 🤝 Contributing

<div align="center">
  <img src="public/app_logo.png" width="80" style="margin: 20px;" />
  <p>We welcome contributions! Please see our <a href="CONTRIBUTING.md">Contributing Guidelines</a> for details.</p>
</div>

## 📄 License

All rights reserved.

## 🙏 Acknowledgments

<div align="center">
  <table>
    <tr>
      <td align="center">🌟</td>
      <td>Special thanks to our amazing community</td>
    </tr>
    <tr>
      <td align="center">👏</td>
      <td>Shoutout to all our contributors</td>
    </tr>
    <tr>
      <td align="center">🙌</td>
      <td>Thanks to the open-source projects we use</td>
    </tr>
  </table>
</div>

<div align="center">
  <img src="public/app_logo.png" width="60" style="margin: 20px 0;" />
  <p>Made with ❤️ by <a href="https://github.com/DuckBuck-Studios">DuckBuck Studios</a></p>
</div>

---

<div align="center">
  <p>
    <a href="https://duckbuck.app/careers">
      <img src="public/app_logo.png" width="40" style="vertical-align: middle; margin-right: 10px;" />
      <span>Want to join us? Check out our <strong>careers page</strong>!</span>
    </a>
  </p>
</div>
