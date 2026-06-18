import { useState } from "react"

const UserInput=({addUser})=>{
    
    const [name,setName]=useState("")

    return(<>
        <input onChange={(e)=>setName(e.target.value)}></input>
        <button onClick={()=>addUser(name)}>add</button>
    </>)
}

export default UserInput