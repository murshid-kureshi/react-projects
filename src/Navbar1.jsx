import React from 'react'
import { Link } from 'react-router-dom';


const Navbar1 = () => {
  return (
    <div>
     <nav style={{backgroundColor:'black' , display:'flex',gap:'20px',alignItems:'center', height:'50px'}}>
        <Link to='/' style={{color:'white', fontWeight:'bold'}}>Home</Link>
        <Link to='about' style={{color:'white',fontWeight:'bold'}}>About</Link>
        <Link to='contact' style={{color:'white', fontWeight:'bold'}}>Contact</Link>
     </nav>
    </div>
  )
}

export default Navbar1