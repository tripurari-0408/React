import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)

  // let counter = 15

  const addValue = () => {
    // counter = counter + 1
    setCounter(counter+1)
    // console.log("clicked", counter);
  }

  const removeValue = () => {
    // counter = counter - 1
    setCounter(counter-1)
    // console.log("clicked", counter);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <h2>Counter Value: {counter}</h2>
      
      <button onClick={addValue}>Add value {counter}</button>  
      <br />
      <button onClick={removeValue}>Remove value {counter}</button>  
      <p>Footer: {counter}</p>
      </>
  )
}

export default App
