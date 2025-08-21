import React from 'react'
import { Link } from 'react-router-dom'

const Missing = () => {
  return (
    <main className="Missing">
      <h1>Page Not Found</h1>
    <p>Well that is disappointing</p>
    <p><Link to="/">Go back to Home</Link></p>

    </main>
  )
}

export default Missing
