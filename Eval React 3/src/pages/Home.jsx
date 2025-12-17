import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?t=tenet&apikey=9abe8f0d`
        )
        const data = await response.json()
        setMovie(data)
      } catch (error) {
        console.error('Error fetching movie:', error)
      }
    }

    fetchMovie()
  }, [])

  return (
    <div>
      <h1>API Test</h1>
      {movie && (
        <div>
          <h2>{movie.Title}</h2>
          <p>{movie.Year}</p>
          <Link to={`/items/${movie.imdbID}`}>View Full Details</Link>
        </div>
      )}
    </div>
  )
}
