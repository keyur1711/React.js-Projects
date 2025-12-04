import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(5)

  // const [but, setBut] = useState(disabled)

  const addValue = () => {
    console.log("clicked", counter);
    setCounter(counter + 1)
    setCounter(counter - 1)
    setCounter(counter + 1)
    // setCounter(counter + 1)
    if (counter == 30) {
      setCounter(30)
      alert("You dont add value after the value is 30")
      window.location.reload()
    }
  }

  const removeValue = () => {
    setCounter(counter - 1)
    if (counter == 0) {
      setCounter(0)
      alert("You dont remove value after the value is 0")
      window.location.reload()
    }
  }
  return (
    <>
      <h1>Chai Aur React</h1>
      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <br />
      <button onClick={removeValue} >Remove Value</button>
    </>
  )
}

export default App