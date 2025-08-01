import React, { useState } from 'react'
import { useRef } from 'react'

function String() {

    const ele=useRef()
    const [even,seteven]=useState()
    const[odd,setodd]=useState()



    

  return (
    <div className='h-screen bg-amber-100 px-4'>
        <label className='underline' htmlFor="name">Enter the number</label>
        <input  ref={ele} htmlFor="name"className='border-3'></input>
        <button onClick={()=>{
            if(ele.current.value%2)
            {
                seteven(true)
                setodd(false)
            }
            
            else
            {
                seteven(false)
                setodd(true)
            }
        }}  className='border-3 hover:bg-amber-500'>Clicked</button>

    </div>
  )
    }


export default String