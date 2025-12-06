import React from 'react'
import { Link } from 'react-router-dom';


const Contact1 = () => {
  return (
    <div style={{textAlign:'center'}}>
       <h1>Contact Us</h1>
       <p>Have questions? Reach out to us via email or phone.</p>
       <Link to='/'>
       <button>Go To Back</button>
       </Link>
    </div>
  )
}

export default Contact1