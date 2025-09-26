import { useState } from 'react'
import './App.css'

function App() {
  const [value, setValue] = useState(0);

  /* const addValue = () => {
    setValue(value + 1);
  }

  const decreaseValue = () => {
    value > 0 ? setValue(value - 1) : setValue(value);
  } */
  return (
    <>
     <h1>React course {value}</h1>
     <h2>Counter value : {value}</h2>
     <button onClick={() => {
        setValue(value + 1);
     }}>Add Value</button>
     <button onClick={() => {
      value > 0 ? setValue(value - 1) : setValue(value);
     }}>Decrease Value</button>
     <p>footer: {value}</p>
    </>
  )
}

export default App
