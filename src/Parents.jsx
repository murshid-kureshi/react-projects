import React, { useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

const Parents = () => {
    const [count1,setcount1] = useState(0)
    const [count2,setcount2] = useState(10)
    const [count3,setcount3] = useState(50)
    const [count4,setcount4] = useState(0)


    const incrementCount1 = useCallback(() => {
        setcount1(count1+1)
    },[count1])


     const incrementCount2 = useCallback (() => {
        setcount2(count2+1)
    },[count2])



     const decrementCount1 = useCallback(() => {
        setcount3(count3-1)
    },[count3])


     const decrementCount2 = useCallback (() => {
        setcount4(count4-1)
    },[count4])
  return (
    <div>
      <Title/> <br />
      <Count count={count1} text="counter1"/> 
      <Button handleClick ={incrementCount1}>incrementCount-1</Button>

      <Count count={count2} text="counter2"/> 
      <Button handleClick ={incrementCount2}>incrementCount-2</Button>


       <Count count={count3} text="counter3"/> 
      <Button handleClick ={decrementCount1}>decrementCount-3</Button>

      <Count count={count4} text="counter4"/> 
      <Button handleClick ={decrementCount2}>decrementCount-4</Button>
    </div>
  )
}

export default React.memo(Parents)
