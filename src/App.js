import logo from './logo.svg';
import './App.css';

import { useState } from 'react';
function App() {

  const [counter,setCounter] = useState(1);

  function hendleIncrease()
  {
    setCounter(prev => prev + 1);
    setCounter(prev => prev + 1);
  }

  return (
    <div className="App">
    <h1>Số lượng: {counter}</h1>
    <button onClick={hendleIncrease}>CLick Me</button>
    </div>
  );
}

export default App;

fetch('https://reqres.in/api/users', {
  headers: {
    'x-api-key': 'reqres-free-v1'
  }
})
.then(res => res.json())
.then(data => console.log(data))

