import React, { useState } from 'react'

const Color = () => {
    // const [Color, setColor] = useState("green")
    const [name,setName] = useState("murshid")

    // function changename(){
    //     setName("murshid kureshi")
    // }
    return (
        <div>
            {/* {Color} */}
            {name}
            <button onClick={()=>{setName("murshid kureshi")}}>full name</button>
            
        </div>
    )
}

export default Color
