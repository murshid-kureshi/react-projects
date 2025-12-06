import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Axios = () => {
    const [photo,setPhotos] = useState([])
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/photos')
              .then((response) =>{ setPhotos(response.data) })
              .catch((error)=>{console.log(error);})
             
    },[])

  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
        <h1>AXIOS</h1>
      <ul>
        {photo.map((ab)=>(<li key={ab.id}>{ab.title}</li>))}
      </ul>
    </div>
  )
}

export default Axios
