import React from 'react'
import { Link } from 'react-router-dom';


const Home1 = () => {
  return (
    <div style={{textAlign:'center'}}>
      <br />
        <h1>Welcome to My React Website 🌍</h1><br />
        <p>This is a simple React app with navigation built using <b>React Router DOM.</b> Use <br />the navigation bar above to explore different pages like <b>About</b>and <b>Contact</b></p>
        <br />
        <Link to='/about'>
        <button>Lern More</button>
        </Link>

        
    </div>
  )
}

export default Home1