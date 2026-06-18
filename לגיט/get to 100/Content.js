import { isDisabled } from "@testing-library/user-event/dist/utils"
import { useState } from "react"

const Content = () => {
    const [num, setNum] = useState(0)

    const [isdisplay, setdisplay] = useState(true)
    const toggle = () => {
        setdisplay(!isdisplay)
    }
    return (<>
        <button onClick={toggle}>toggle</button>
        {isdisplay ? <div style={{ "color": "red" }}>Hi we learn react</div > : <div style={{ "color": "black" }} >Hi we learn react</div>}

        <button onClick={()=>setNum(num + 1)}>increase</button>

        <button onClick={()=>setNum(num - 1)}>decrease</button>

        <button onClick={()=>setNum(0)}>set to zero</button>
   <br>   </br>
      <h1>{num}</h1> 
    </>

    )
}
export default Content