import { useState } from "react"
import TextArea from "./TextArea"

const KeyboardMain=()=>{
    const englishArr=["q","w","e","r","t","y","u","i","o","p","\n","a","s","d","f","g","h","j","k","l",";",'"',"\n","z","x","c","v","b","n","m"]

    const hebrewArr=["/","'","ק","ר","א","ט","ו","ן","ם","פ","\n",".","ץ","ש","ד","ג","כ","י","ח","ל","ך","ף","\n","ת","צ","מ","נ","ה","ב","ס","ז"]

    const [letters,setLetters]=useState([])
    const [color,setColor]=useState("black")
    const [language, setLanguage] = useState("en")
    const [size,setSize]=useState("15")
    const popLetter=()=>{
        letters.pop()
        setLetters([...letters]);
    }
    const clearLetter=()=>{
     
        setLetters([]);
    }
   
    const AddLetter=(letter)=>{
        const obj={
            letter:letter,
            color:color,
            font:"Arial",
            fontSize:size
        }
       setLetters([...letters,obj]);
    }
   


    return(<>
    <h1>Keyboard</h1>

    <TextArea letters={letters}></TextArea>
 <div>
          <div>
            <button onClick={()=>setLanguage("en")}>english</button>
            <button onClick={()=>setLanguage("he")}>עברית</button>
            <button onClick={()=>AddLetter(" ")}>רווח</button>
            <button onClick={()=>popLetter()}>מחיקה</button>
            <button onClick={()=>clearLetter()}>מחק הכל</button>
            <button onClick={()=>setSize(String(Number(size)+1))}>A+ </button>
            

            <input type="color" onChange={(e)=>setColor(e.target.value)}></input>
            </div></div>
     { language=="en"? englishArr.map((letter)=>{return  letter==="\n"?<br></br>: <button   onClick={()=>AddLetter(letter)}>{letter}</button> }):
     hebrewArr.map((letter)=>{ return letter==="\n"?<br></br>: <button  onClick={()=>AddLetter(letter)}>{letter}</button> })} 

    </>
    )
}

export default KeyboardMain