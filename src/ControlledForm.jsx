
import React, { useState } from 'react'

const ControlledForm = () => {
    const [inputValue,setInputValue]=useState("")

    const handleChange=(event)=>{
        setInputValue(event.target.value)
    }
    const handleSubmit=(event)=>{
        event.preventDefault()
        alert(`submitted value:${inputValue}`)
    }
  return (
    <form action="" onSubmit={handleSubmit}>
        <input type="text" value={inputValue} onChange={handleChange}/>
        <button type="submit">submit</button>
    </form>
  )
}

export default ControlledForm