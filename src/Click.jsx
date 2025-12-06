import React, { useState } from 'react'

const Click = () => {
    const [click,setClick] = useState("welcome to react")
  return (
    <div>
      {click}
      <button onClick={()=>{setClick("you clicked the button")}}>clickme</button>
    </div>
  )
}

export default Click
