import React from 'react'

const List = () => {
    const items =[
        { id: 1, name: "apple" },
        { id: 2, name: "orange" },
        { id: 3, name: "Banana" }

    ]
  return (
    <div>
      {items.map((a)=>
      <li key={a.id}>{a.name} </li>
    )}
    </div>
  )
}

export default List
