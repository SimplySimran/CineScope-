import { Clapperboard } from 'lucide-react'
import { Link } from 'react-router-dom'

function Brand({ onClick }) {
  return (
    <Link className="brand" onClick={onClick} to="/" aria-label="CineScope home">
      <span className="brand-mark">
        <Clapperboard aria-hidden="true" />
      </span>
      <span className="brand-word">
        cine<span>scope</span>
      </span>
    </Link>
  )
}

export default Brand
