import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function ItemsList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [year, setYear] = useState('2020')

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?s=movie&y=${year}&type=movie&apikey=9abe8f0d`
        )
        const data = await response.json()
        setItems(data.Search || [])
      } catch (error) {
        console.error('Error fetching movies:', error)
      }
      setLoading(false)
    }
    
    fetchMovies()
  }, [year])

  const handleYearChange = (e) => {
    setYear(e.target.value)
  }

  return (
    <div>
      <h1>Movies</h1>
      <div>
        <label>Select Year: </label>
        <input
          type="number"
          value={year}
          onChange={handleYearChange}
          min="1900"
          max="2025"
        />
      </div>

      {loading && <p>Loading...</p>}

      <div>
        {items.map((item) => (
          <div key={item.imdbID} style={{ border: '1px solid black', padding: '10px', margin: '10px 0' }}>
            <h3>{item.Title}</h3>
            <p>{item.Year}</p>
            <img src={item.Poster} alt={item.Title} style={{ width: '100px' }} />
            <Link to={`/items/${item.imdbID}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  )
}