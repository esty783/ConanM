import UserItem from "./UserItem"


const GameMain=({users,ChangeNum,Leave})=>{
    return(<>
        <h1>Game Start...</h1>
        {users.map((user)=>{return <UserItem user={user} ChangeNum={ChangeNum}Leave={Leave} ></UserItem>})}
    </>)
}

export default GameMain