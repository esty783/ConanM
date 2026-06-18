const TextArea=({letters})=>{
    
    return (<div>
        {letters.map((letterItem)=>{console.log(letterItem.color); return <span style={{color:letterItem.color,fontSize:letterItem.fontSize+"pt"}}>{letterItem.letter}</span>})}
    </div>)
}

export default TextArea;