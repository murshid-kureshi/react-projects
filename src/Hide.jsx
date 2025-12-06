import React, { useState } from 'react'

const Hide = () => {
    const [showtext,setShowtext] = useState("HELLO REACT LEARNER!")
    const [showtxt,setShowtxt] = useState()
  return (
    <div>
      {showtext}
      <button onClick={()=>{setShowtext(showtxt)}}>hide text</button>
    </div>
  )
}

export default Hide
