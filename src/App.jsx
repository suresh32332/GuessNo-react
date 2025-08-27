
import './App.css'


import { useState } from "react";
import "./App.css";

function App() {
  const [result, setResult] = useState("");
  const [input, setInput] = useState("");

  function submitButton() {
    const random = Math.floor(Math.random() * 10) + 1;
    console.log("Random:", random);

    const userInput = parseInt(input);

    if (userInput >= 1 && userInput <= 10) {
      if (random === userInput) {
        setResult("✅ Correct...");
        setInput("");
      } else {
        setResult("❗ Incorrect...");
         setInput(""); 
      }
    } else {
      alert("❌ Please enter a number between 1 and 10.");
       setInput(""); 
    }
  }

  return (
    <div className="head-box ">
      <h1>Find the guessing Number from 1 to 10</h1>
      <input
        type="number"
        placeholder="Enter your guess number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={submitButton}>Submit</button>
      <h3>{result}</h3>
    </div>
  );
}

export default App;

