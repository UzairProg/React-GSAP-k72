# React GSAP K72 - Animated Portfolio Website

A modern, highly animated portfolio-style website built with React, GSAP, and Tailwind CSS. Features smooth page transitions, scroll-triggered animations, and immersive UI effects inspired by creative agency design patterns.

![Project Preview](https://via.placeholder.com/800x400/000000/FFFFFF?text=React+GSAP+K72+Portfolio)

## ✨ Features

### 🎬 Advanced Animations
- **Staircase Transitions** - Smooth page transitions with staggered animation effects
- **ScrollTrigger Integration** - Dynamic scroll-based animations that respond to user interaction
- **Pinned Sections** - Elements that stick during scroll with synchronized image changes
- **Interactive Navigation** - Full-screen navigation menu with animated overlays
- **GSAP Timeline Animations** - Coordinated, complex animation sequences

### 🎨 UI/UX Highlights
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Modern Typography** - Custom font integration with viewport-based sizing
- **Hover Effects** - Interactive elements with smooth color and transform transitions
- **Video Backgrounds** - Immersive full-screen video elements
- **Dynamic Content** - Context-based state management for seamless user experience

### Home Page
![Home Page](./public/screenshots/homePage.png)

### Navigation Menu
![Navigation](./public/screenshots/navbar.gif)

### Agency Page
![Agency Page](./public/screenshots/agence.gif)

### Projects
![Projects](./public/screenshots/projets.gif)

### 🚀 Performance
- **React 19** - Latest React features and optimizations
- **Vite Build Tool** - Lightning-fast development and optimized production builds
- **Code Splitting** - Efficient route-based code splitting with React Router
- **Tailwind CSS** - Utility-first CSS for minimal bundle size

## 🛠️ Tech Stack

- **[React 19](https://react.dev/)** - JavaScript library for building user interfaces
- **[GSAP (GreenSock)](https://gsap.com/)** - Professional-grade animation library
- **[@gsap/react](https://gsap.com/docs/v3/React/)** - Official React bindings for GSAP
- **[ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)** - GSAP plugin for scroll-based animations
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[React Router v7](https://reactrouter.com/)** - Declarative routing for React
- **[Vite](https://vitejs.dev/)** - Next-generation frontend build tool

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/UzairProg/React-GSAP-k72.git
   cd React-GSAP-k72/react_gsap_k72Clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🏗️ Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The build output will be in the `dist` directory, ready for deployment.

## 📂 Project Structure

```
react_gsap_k72Clone/
├── public/
│   └── fonts/              # Custom font files
├── src/
│   ├── assets/             # Static assets
│   ├── components/
│   │   ├── common/         # Shared components (Stairs)
│   │   ├── home/           # Home page components
│   │   ├── Navigation/     # Navigation components
│   │   └── projects/       # Project components
│   ├── context/            # React Context providers
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Agence.jsx
│   │   └── Projects.jsx
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎯 Key Components

### Stairs Component
Handles page transition animations with staggered effects.

### NavbarFull
Full-screen navigation menu with animated links and hover effects.

### ScrollTrigger Sections
Components with scroll-based pinning and content changes (e.g., Agence page).

### Video Background
Full-screen video integration for immersive landing pages.


> **Note:** Replace placeholder images with actual screenshots or GIFs of your project

## 🚀 Deployment

This project can be easily deployed to various hosting platforms:

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
1. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```
2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/React-GSAP-k72",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy:
   ```bash
   npm run deploy
   ```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Reporting Issues
If you find a bug or have a suggestion, please [open an issue](https://github.com/UzairProg/React-GSAP-k72/issues).

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**UzairProg**
- GitHub: [@UzairProg](https://github.com/UzairProg)
- Repository: [React-GSAP-k72](https://github.com/UzairProg/React-GSAP-k72)

## 🙏 Acknowledgments

- Inspired by [K72](https://k72.ca/) creative agency design
- GSAP animation techniques from GreenSock documentation
- React community for excellent tools and resources

## 📚 Additional Resources

- [GSAP Documentation](https://gsap.com/docs/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)

---

⭐ If you find this project helpful, please give it a star!

**Made with ❤️ using React, GSAP, and Tailwind CSS**

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
