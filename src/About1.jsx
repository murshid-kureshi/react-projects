import React from 'react'
import { Link } from 'react-router-dom';


const About1 = () => {
  return (
    <div style={{textAlign:'center'}}>
        <h1>About Us</h1>
        <p>This is the About page. Learn more about our mission and team.</p>
        <Link to='/'>
        <button>Go Back Home</button>
        </Link>
    </div>
  )
}

export default About1