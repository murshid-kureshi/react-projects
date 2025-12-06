import React from 'react'
import { Link } from 'react-router-dom'

const Loginnow = () => {
  return (
    <div>
      <h1>Login now</h1>
      <input type="text" id="" name="" placeholder="Enter Name" />
      <input type="text" id="" name="" placeholder="Enter Password" />
      <p><p>click here to <Link to='/'>loginnow</Link></p></p>
    </div>
  )
}

export default Loginnow
