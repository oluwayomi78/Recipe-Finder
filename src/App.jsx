import { useState } from 'react'
import axios from 'axios'
import './App.css'

const App = () => {
  const [searchInput, setSearchInput] = useState('')
  const [display, setDisplay] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const Search = () => {
    if (!searchInput.trim()) {
      setError("Please enter an ingredient or meal name.");
      return;
    }

    setLoading(true);
    setError(null);
    
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchInput}`;

    axios.get(url)
      .then((res) => {
        console.log(res.data);
        setDisplay(res.data);
        if (res.data.meals === null) {
          setError('No recipes found for your search. Try a different ingredient or meal name.');
        }
      })
      .catch((err) => {
        console.log(err, 'error occurred while fetching data');
        setError('Something went wrong while searching. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      Search();
    }
  }

  // const clearSearch = () => {
  //   setSearchInput('');
  //   setDisplay([]);
  //   setError(null);
  // }
  return (
    <div className="app-container">
      <div className="header">
        <h1 className="app-title">Recipe Finder</h1>
        <p className="app-subtitle">Discover delicious recipes from around the world</p>
      </div>

      <div className="search-container">
        <div className="search-form">
          <input 
            type="text" 
            className="search-input"
            placeholder="Enter ingredient or meal name..." 
            value={searchInput} 
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            className="btn btn-primary" 
            onClick={Search} 
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
          {/* <button 
            className="btn btn-secondary" 
            onClick={clearSearch}
          >
            Clear
          </button> */}
        </div>
        
        {error && <div className="error-message">{error}</div>}
      </div>

      <div className="results-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Searching for delicious recipes...</p>
          </div>
        ) : display.meals && display.meals.length > 0 ? (
          <div className="recipes-grid">
            {display.meals.map(meal => (
              <div key={meal.idMeal} className="recipe-card">
                <img 
                  src={meal.strMealThumb} 
                  alt={meal.strMeal} 
                  className="recipe-image"
                />
                <div className="recipe-content">
                  <h2 className="recipe-title">{meal.strMeal}</h2>
                  {meal.strYoutube && (
                    <a 
                      href={meal.strYoutube} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="recipe-link"
                    >
                      Watch Recipe
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : !loading && searchInput && (
          <div className="no-results">
            <div className="no-results-icon">🍽️</div>
            <p>Start searching to discover amazing recipes!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
