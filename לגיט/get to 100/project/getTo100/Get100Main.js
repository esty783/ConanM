import { useState } from "react";
import UserInput from "./UserInput";
import GameMain from "./GameMain";

const Get100Main=()=>{
    
    const [gameStatus,setGameStatus]=useState(1)
    const [users,setUsers]=useState([])
    

    const AddUser=(name)=>{
        const obj={
            id:users.length+1,
            name:name,
            num:Math.floor(Math.random()*100),
            steps:0,
            win:false,
            disabled:true
        }

        setUsers([...users,obj])
        console.log(users)
    }

    const StartGame=()=>{
        const updatedUsers=users.map((item,key)=>{
            if(key==0)
               item.disabled=false
            return item;
        })

        setUsers(updatedUsers)
        setGameStatus(2)
    }
    const Leave=(user)=>{
        const updatedUsers=users.filter((item)=>item.id!=user.id)
        setUsers(updatedUsers)
    }
    const ChangeNum=(user)=>{
        const updatedUsers=users.map((item,index)=>{
            if(user.id==item.id){
                if(user.num==100)
                    user.win=true
                if(index<users.length-1)
                    users[index+1].disabled=false;
                else
                    users[0].disabled=false;
                return user;
            }  
            return item;
        })

        setUsers(updatedUsers)

      
    }
    
    return(<>
       <h1>Get to 100</h1>

       <button onClick={()=>setGameStatus(1)}>add user</button>
       <button onClick={()=>StartGame()} disabled={users.length<2}>start game</button>
        
        <div>
            {gameStatus==1&&<UserInput addUser={AddUser}></UserInput>}
            {gameStatus==2&&<GameMain users={users} ChangeNum={ChangeNum} Leave={Leave}></GameMain>}
        </div>
    </>
    )
}

export default Get100Main;