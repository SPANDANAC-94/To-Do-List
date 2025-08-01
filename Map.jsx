import React, { useState } from 'react'

function Map() {
 const[items,setItems]=useState(
[
    {
        names:"Spandana",
        age:"20"
    },
    {
        names:"chandana ",
        age:"20"
    },
    {
        names:"meshu",
        age:"22"

    }
]
 )
  const  filtered=items.filter((e)=>e.age>20);
  return (
  <div>
  {
   filtered.map(e=>(
        <>
        <p>{e.names}</p>
        <p>{e.age}</p>

        </>
    ))
  }
 
  </div>


  )
}

export default Map