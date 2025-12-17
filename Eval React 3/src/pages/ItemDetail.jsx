import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function ItemDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?i=${id}&apikey=9abe8f0d`
        )
        const data = await response.json()
        setItem(data)
      } catch (error) {
        console.error('Error fetching movie:', error)
      }
    }
    
    fetchMovie()
  }, [id])

  if (!item) return <p>Movie not found</p>

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>{item.Title}</h1>
      <img src={item.Poster} alt={item.Title} style={{ width: '200px' }} />
      <p><strong>Year:</strong> {item.Year}</p>
      <p><strong>Runtime:</strong> {item.Runtime}</p>
      <p><strong>Genre:</strong> {item.Genre}</p>
      <p><strong>Director:</strong> {item.Director}</p>
      <p><strong>Plot:</strong> {item.Plot}</p>
      <p><strong>Rating:</strong> {item.imdbRating}</p>
    </div>
  )
}
