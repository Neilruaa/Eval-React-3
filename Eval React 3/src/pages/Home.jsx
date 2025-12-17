import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h1>Movie Catalog</h1>
      <Link to="/items">View All Movies</Link>
    </div>
  )
}
