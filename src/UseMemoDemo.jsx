import React, { useMemo, useState } from 'react'

function UseMemoDemo  () {
    const [number, setNumber] = useState(0);
    const [theme, setTheme]= useState(false);


    const double = useMemo(()=>{
        console.log("calculateing...");
        return number * 2;
            },[number]);


            const themestyle ={
                backgroundcolor: theme ? "black" : "white",
                color: theme ? "white":"black",
                padding: "20px",
                 
            };
    
  return (
    <div style={themestyle}>
        <h2>useMemo Demo</h2>
        <p>number: {number}</p>
        <p>Double {double}</p>

        <button onClick={()=> setNumber(number + 1)}>increase number</button>
        <button onClick={()=> setTheme(!theme)}>change theme</button>
      
    </div>
  );
}

export default UseMemoDemo
