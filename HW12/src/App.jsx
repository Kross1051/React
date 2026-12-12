
import { useState } from 'react'
import './App.css'
import ValueDisplay from './ValueDisplay';

function App() {

  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value)
  };


  return (
    <div className="app">
      <h1>Current and Previous Value</h1>
      <input 
        type="text" 
        value={text}
        onChange={handleChange}
        placeholder='Some'
        className='input-field'
        />

        <ValueDisplay value={text}/>
    </div>
  )
}

export default App
