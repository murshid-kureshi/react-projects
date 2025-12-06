import React from 'react'

const Employeelist = () => {
    const Employee =[
        { id: 1, name: "abhi",position: "HR" },
        { id: 2, name: "kureshi",position: "branch manager" },
        { id: 3, name: "ronaldo",position: "senior developer" },
        { id: 4, name: "messi",position: "developer" },

    ]
  return (
    <div>
      {Employee.map((a)=>
      <li key={a.id}>{a.name} -- {a.position} </li>
    )}
    </div>
  )
}

export default Employeelist
