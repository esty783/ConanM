const TextArea=({letters})=>{
    return (<div>
        {letters.map((letterItem)=>{return <span style={{color:letterItem.color}}>{letterItem.letter}</span>})}
    </div>)
}

export default TextArea;