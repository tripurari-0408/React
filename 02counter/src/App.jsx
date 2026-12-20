import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [Counter, setCounter] = useState(15)

  // let counter = 15

  const addValue = () => {
    // counter = counter + 1
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    // console.log("clicked", counter);
  }

  const removeValue = () => {
    // counter = counter - 1
    setCounter(prevCounter => prevCounter - 1)
    setCounter(prevCounter => prevCounter - 1)
    setCounter(prevCounter => prevCounter - 1)
    // console.log("clicked", counter);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <h2>Counter Value: {Counter}</h2>
      
      <button onClick={addValue}>Add value {Counter}</button>  
      <br />
      <button onClick={removeValue}>Remove value {Counter}</button>  
      <p>Footer: {Counter}</p>
      </>
  )
}

export default App
