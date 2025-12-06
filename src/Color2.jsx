import React, { useReducer } from 'react'
function reducer(state,action){
    switch(action.type){
        case "changecolor": return "red"
    }
}

const Color2 = () => {
    const [color,dispatch]=useReducer(reducer,"blue")
  return (
    <div>
      <span>{color}</span>
      <button onClick={()=>{dispatch({type:"changecolor"})}}>change color </button>
    </div>
  )
}

export default Color2
