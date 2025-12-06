import React, { useState } from 'react'

const Todolit = () => {
    const [task,setTask]=useState("") 
    const [tasks,setTasks]=useState([])

    function handleAddTask (){
        if(task.trim()  !==""){
            setTasks([...tasks,task])
            setTask("")
        }
    }
    function handleDeleteTask(index){
        const updatedTasks = tasks.filter((item,i)=> i !== index)
        setTasks(updatedTasks)

    }
  return (
    <div>
      <h1>Todo list</h1>

      <input type="text" name="" id="" value={task} onChange={(e)=>{setTask(e.target.value)}} />

      <button onClick={handleAddTask}>Add</button>
      <ul>
        {tasks.map((item, index)=> (
            <li key={index}> {item} <button onClick={()=>(handleDeleteTask(index))}> Delete</button> </li>

        ))}
      </ul>
    </div>
  )
}

export default Todolit
