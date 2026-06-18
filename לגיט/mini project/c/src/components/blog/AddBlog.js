import { useState } from "react"
import Axios from "axios"
const AddBlog=()=>{

    
    const [author,setName]=useState("")
    const [tital,setTital]=useState("")
    const [body,setbody]=useState("")

    const handleSubmit=async(e)=>{
       const {data}=await Axios.post("http://localhost:4555/api/blog/addBlog",{tital, body, author})
    }

  
 
   
    return(
        <form onSubmit={handleSubmit}>

       <input onChange={(e)=>setName(e.target.value)}></input>
       <input onChange={(e)=>setTital(e.target.value)}></input>
       <input onChange={(e)=>setbody(e.target.value)}></input>
       <button type="submit">submit</button>
    
        </form>
    )
}
export default AddBlog