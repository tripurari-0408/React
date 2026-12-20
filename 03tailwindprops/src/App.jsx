import { useState } from "react"
import "./App.css"
import Card from "./components/card"


function App() {
  const [Count, setCount] = useState(0)
  let myObj = {
    username: "Tripurari",
    age: 22
  }
  let newArr = [1,2,3,4,5]
  return (
    <>
    <h1 className="text-3xl font-bold underline text-center mt-10">Tailwind Test</h1>
      <Card username="Chai aur code" someObject = {newArr} btnText="Click Me"/>
      <Card username="Another User" someObject = {myObj} btnText="Visit me"/> /*I unable to pass default value of btntext as props, so it will take default value from card*/
    </>
  )
}

export default App  