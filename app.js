import React from 'react';

function Movie({ title, director, year, studio, poster }) {
  return (
    <div style={{ border: '1px solid gray', padding: '15px', margin: '10px', width: '250px', borderRadius: '8px' }}>
      <img src={poster} alt={title} style={{ width: '100%', borderRadius: '4px' }} />
      <h2>{title}</h2>
      <p><strong>Режисер:</strong> {director}</p>
      <p><strong>Рік випуску:</strong> {year}</p>
      <p><strong>Кіностудія:</strong> {studio}</p>
    </div>
  );
}

function App() {
  const moviesCollection = [
    {
      id: 1,
      title: "Інтерстеллар",
      director: "Крістофер Нолан",
      year: 2014,
      studio: "Paramount Pictures",
      poster: "https://via.placeholder.com/250x350?text=Interstellar"
    },
    {
      id: 2,
      title: "Матриця",
      director: "Брати Вачовскі",
      year: 1999,
      studio: "Warner Bros.",
      poster: "https://via.placeholder.com/250x350?text=Matrix"
    },
    {
      id: 3,
      title: "Дюна",
      director: "Дені Вільнев",
      year: 2021,
      studio: "Legendary Pictures",
      poster: "https://via.placeholder.com/250x350?text=Dune"
    }
  ];

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Улюблені фільми</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {moviesCollection.map((movie) => (
          <Movie 
            key={movie.id} 
            title={movie.title} 
            director={movie.director} 
            year={movie.year} 
            studio={movie.studio} 
            poster={movie.poster} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;