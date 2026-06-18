import { useState } from "react"
import TextArea from "./TextArea"

const KeyboardMain=()=>{

    const [letters,setLetters]=useState([])
    const [color,setColor]=useState("black")

   
    const AddLetter=(letter)=>{
        const obj={
            letter:letter,
            color:color,
            font:"Arial",
            fontSize:15
        }
       setLetters([...letters,obj]);
    }

    return(<>
    <h1>Keyboard</h1>

    <TextArea letters={letters}></TextArea>
    <input type="color" onChange={(e)=>setColor(e.target.value)}></input>
    <button onClick={()=>AddLetter("A")}>A</button>
    <button onClick={()=>AddLetter("B")}>B</button>
    </>)
}

export default KeyboardMain