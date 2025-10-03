# 🍽️ Recipe Finder

A modern, responsive React application that helps you discover delicious recipes from around the world using TheMealDB API.

![Recipe Finder Screenshot](https://img.shields.io/badge/React-19.1.1-blue?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.14-green?style=flat-square&logo=vite)
![Axios](https://img.shields.io/badge/Axios-1.12.2-purple?style=flat-square)

## ✨ Features

- 🔍 **Smart Search**: Search for recipes by ingredient or meal name
- 📱 **Responsive Design**: Beautiful UI that works on desktop, tablet, and mobile
- 🎨 **Modern Styling**: Gradient backgrounds, smooth animations, and card-based layout
- ⚡ **Fast Loading**: Built with Vite for lightning-fast development and production builds
- 🌐 **Real-time Data**: Fetches fresh recipe data from TheMealDB API
- 🎥 **Video Recipes**: Direct links to YouTube cooking tutorials
- 🚀 **Smooth UX**: Loading states, error handling, and keyboard navigation

## 🚀 Demo

Try searching for ingredients like "chicken", "pasta", "beef", or meal names like "pizza", "burger", "curry" to discover amazing recipes!

## 🛠️ Technologies Used

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite (Rolldown)
- **HTTP Client**: Axios
- **Styling**: CSS3 with modern features
- **API**: TheMealDB (Free recipe database)
- **Linting**: ESLint with React plugins

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/oluwayomi78/Recipe-Finder.git
   cd Recipe-Finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

## 🏗️ Project Structure

```
Recipe-Finder/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css          # Main styling
│   ├── App.jsx          # Main component
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML template
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
└── README.md           # Project documentation
```

## 🎯 How It Works

1. **Search Input**: Enter an ingredient (e.g., "chicken") or meal name (e.g., "pasta")
2. **API Call**: The app fetches data from TheMealDB API
3. **Results Display**: Recipes are displayed in a responsive grid layout
4. **Recipe Details**: Each card shows the meal image, name, and YouTube link
5. **Error Handling**: User-friendly messages for empty results or API errors

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 API Reference

This project uses [TheMealDB API](https://www.themealdb.com/api.php):
- **Endpoint**: `https://www.themealdb.com/api/json/v1/1/search.php?s={search_term}`
- **Free to use**: No API key required
- **Rate Limit**: None for free tier

## 🎨 Styling Features

- **Gradient Background**: Beautiful purple-blue gradient
- **Card Hover Effects**: Smooth transitions and scaling
- **Responsive Grid**: Auto-adjusting layout for all screen sizes
- **Loading Animation**: Spinning loader with descriptive text
- **Mobile-First**: Optimized for mobile devices
- **Modern Typography**: Clean, readable font choices

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🚀 Performance Optimizations

- Vite for fast hot module replacement (HMR)
- Optimized images with proper sizing
- Efficient state management
- Debounced search functionality
- Lazy loading ready (can be implemented)

## 🔮 Future Enhancements

- [ ] Recipe details modal with full instructions
- [ ] Favorite recipes functionality
- [ ] Recipe categories/filters
- [ ] Ingredient-based filtering
- [ ] Recipe sharing capabilities
- [ ] Offline support with service workers
- [ ] Recipe rating system
- [ ] Nutritional information display

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**oluwayomi78**
- GitHub: [@oluwayomi78](https://github.com/oluwayomi78)

## 🙏 Acknowledgments

- [TheMealDB](https://www.themealdb.com/) for providing the free recipe API
- [React](https://reactjs.org/) team for the amazing framework
- [Vite](https://vitejs.dev/) for the lightning-fast build tool
- [Axios](https://axios-http.com/) for simplified HTTP requests

---

⭐ **Star this repository if you found it helpful!**
