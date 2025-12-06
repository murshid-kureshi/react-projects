import React from 'react'
import { Link } from 'react-router-dom'

const Register1 = () => {
  return (
    <div>
      <h1>Sing up</h1>
      <input type="text" id="" name="" placeholder="Enter Name" />
      <input type="text" id="" name="" placeholder="Enter Password" />
      <p>click here to <Link to='/loginnow'>Register</Link></p>
      
    </div>
  )
}

export default Register1
