import './App.css';
import { useState } from 'react';
import Result from './Result';


function App() {
  const[secretNum,setSecretNum]=useState(Math.floor(Math.random()*10)+1);

  const[term,setTerm]=useState("");
  function handleChange(e){
    setTerm(e.target.value)
  }
  return (
    <div className="container">
      <div className="head">
        <label htmlFor='term'>
          Guess the number between 1 to 10 
        </label>

      </div>
      <input id='term' 
      type='text' 
      name='term'
      onChange={handleChange}
      />
      <Result secretNum={secretNum} term={term}/>
      
    </div>
  );
}

export default App;
