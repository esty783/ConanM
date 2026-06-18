import UserItem from "./UserItem"


const GameMain=({users,ChangeNum})=>{
    return(<>
        <h1>Game Start...</h1>
        {users.map((user)=>{return <UserItem user={user} ChangeNum={ChangeNum}></UserItem>})}
    </>)
}

export default GameMain