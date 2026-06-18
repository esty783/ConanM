import { useState } from "react";
import KeyboardMain from "./Keyboard/KeyboardMain";
import Get100Main from "./Get100/Get100Main";

function App() {

  const [game,setGame]=useState(1);
 


  return (
    <div className="App" style={{textAlign:"center"}}>
        <button onClick={()=>setGame(1)}>wysiwyg</button>
        <button onClick={()=>setGame(2)}>get to 100</button>

        {game===1&&<KeyboardMain></KeyboardMain>}
        {game===2&&<Get100Main></Get100Main>}
    </div>
  );
}

export default App;
