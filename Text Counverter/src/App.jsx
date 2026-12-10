import { useState } from "react";

import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <>
    <div className="big">

    
      <h1>Text Case Converter</h1>

 
     <input className="inn" type="text" onChange={(event) => setText(event.target.value)} />

<br />
      
    <button className="b1" onClick={() => setText(text.toUpperCase())}>Uppercase</button>
    
      <button className="b2" onClick={() => setText(text.toLowerCase())}>Lowercase</button>
    
      <p className="para">{text}</p>

      </div>
    </>
  );
}

export default App;
