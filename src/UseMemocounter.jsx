import React, { useMemo, useState } from 'react'

const UseMemocounter = () => {
    const [count1,setCount1] = useState(0)
    const [count2,setCount2] = useState(0)

    const Incremntcount1 = () => {
        setCount1(count1+1)
    }

    const Incremntcount2 = () => {
        setCount2(count2+1)
    }

   

    const evenOrOdd = useMemo(()=>{
        let i =0;
        while(i<200000000) i++;
        return count1%2===0
    } , [count1])
  return (
    <div>
      <button onClick={Incremntcount1}>counter 1 : {count1}</button>
      <span> {evenOrOdd?"Even":"Odd"}</span>

      <br /><br />

      <button onClick={Incremntcount2}>counter 2 : {count2}</button>
    </div>
  )
}

export default UseMemocounter
