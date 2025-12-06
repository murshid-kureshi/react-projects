import React, { useRef } from 'react'

const UncontrolledForm = () => {
    const inputRef=useRef()

    const handleSubmit=(event)=>{
        event.preventDefault()
        alert(`submitted value:${inputRef.current.value}`)
    }
  return (
    <form action="" onSubmit={handleSubmit}>
        <input type="text" ref={inputRef}/>
        <button type="submit">submit</button>
    </form>
  )
}

export default UncontrolledForm
