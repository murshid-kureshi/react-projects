import React, { useState } from 'react'

const Counter = () => {
    const [Count,setCount] = useState(0)
  return (
    <div>
      <h1>{Count}</h1>
      <button onClick={()=>{setCount(Count+1)}}>+</button>
      <button onClick={()=>{setCount(Count-1)}}>-</button>
    </div>
  )
}

export default Counter
