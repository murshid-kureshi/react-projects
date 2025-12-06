import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <div>
      <h1>parent component</h1>
      <Child name="jhon" age="25"/>
      <Child name="vishnu" age="20"/>
    </div>
  )
}

export default Parent
