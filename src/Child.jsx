import React from 'react'

const Child = (props) => {
  return (
    <div>
      <h2>hello, {props.name} {props.age} years old </h2>
    </div>
  )
}

export default Child
