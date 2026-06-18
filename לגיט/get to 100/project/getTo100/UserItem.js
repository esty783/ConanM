
const UserItem=({user,ChangeNum,Leave})=>{
    return(<div style={{backgroundColor:user.disabled?"gray":"blue"}}>
        <h1>{user.name}</h1>
        <h2>{user.num}</h2>
        <h2>steps:{user.steps}</h2>
        <button disabled={user.disabled} onClick={()=>ChangeNum({...user,num:user.num+1,steps:user.steps+1,disabled:true})}>+1</button>
        <button disabled={user.disabled} onClick={()=>ChangeNum({...user,num:user.num-1,steps:user.steps+1,disabled:true})}>-1</button>
        <button disabled={user.disabled} onClick={()=>ChangeNum({...user,num:user.num*2,steps:user.steps+1,disabled:true})}>*2</button>
        <button disabled={user.disabled} onClick={()=>ChangeNum({...user,num:user.num/2,steps:user.steps+1,disabled:true})}>/2</button>
        {user.win==true&&<>
            <h3>WIN!!!!</h3>
            <button onClick={()=>{user.num=Math.floor(Math.random()*100);user.steps=0;user.win=false;ChangeNum(user)}}>NEW GAME</button>
            <button onClick={()=>{Leave(user)}}>Leave</button>
        </>}
    </div>)
}

export default UserItem;