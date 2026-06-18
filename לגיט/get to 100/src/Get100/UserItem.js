
const UserItem=({user,ChangeNum})=>{
    return(<div style={{backgroundColor:user.disabled?"gray":"blue"}}>
        <h1>{user.name}</h1>
        <h2>{user.num}</h2>
        <h2>steps:{user.steps}</h2>
        <button onClick={()=>ChangeNum({...user,num:user.num+1,steps:user.steps+1,disabled:true})}>+1</button>
        <button onClick={()=>ChangeNum({...user,num:user.num-1,steps:user.steps+1,disabled:true})}>-1</button>
        <button onClick={()=>ChangeNum({...user,num:user.num*2,steps:user.steps+1,disabled:true})}>*2</button>
        <button onClick={()=>ChangeNum({...user,num:user.num/2,steps:user.steps+1,disabled:true})}>/2</button>

    </div>)
}

export default UserItem;