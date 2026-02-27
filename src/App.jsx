import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import { getRecommendations } from './services/api';

function App() {
  const [categories, setCategories] = useState([
    { title: 'New this week', query: 'The Mother', movies: [] },
    { title: 'Trending Now', query: 'Money Heist', movies: [] },
    { title: 'Action Packed', query: 'John Wick', movies: [] },
    { title: 'Sci-Fi Hits', query: 'Interstellar', movies: [] },
    { title: 'Dramas', query: 'The Godfather', movies: [] },
  ]);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const updatedCategories = await Promise.all(
          categories.map(async (cat) => {
            const movies = await getRecommendations(cat.query);
            return { ...cat, movies: movies || [] };
          })
        );
        setCategories(updatedCategories);
      } catch (error) {
        console.error("Error in fetchAllData:", error);
      }
    };

    fetchAllData();
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Hero movie={categories[1]?.movies[0]} />
        <div className="movie-grids" style={{ marginTop: '-80px' }}>
          {categories.map((cat, idx) => (
            <MovieRow key={idx} title={cat.title} movies={cat.movies} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;