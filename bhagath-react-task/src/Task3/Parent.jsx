import React from 'react'
import Child from './Child'
import { useState } from 'react'

export default function Parent() {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);

  return (

    <div>
      <input type='number' placeholder='Enter the value of a' onChange={(e) => setA(Number(e.target.value))}></input>
      <br></br>
      <input type='number' placeholder='Enter the value of b' onChange={(e) => setB(Number(e.target.value))}></input>
     
      <Child a={a} b={b}></Child>
    </div>

  )
}
