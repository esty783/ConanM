import Axios  from "axios"
import {useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const AddComment=()=>{
    const {id}=useParams()
      
    const [name,setName]=useState("")
    const [content,setContent]=useState("")

    const handleSubmit=async(e)=>{
      const d=await Axios.post(`http://localhost:4555/api/blog/addComment/${id}`,{content, name})
      
    }

    return(
        <form onSubmit={handleSubmit}>

       <input onChange={(e)=>setName(e.target.value)}></input>
       <input onChange={(e)=>setContent(e.target.value)}></input>
       
       <button type="submit">submit</button>
    
        </form>
    )
}
export default AddComment



