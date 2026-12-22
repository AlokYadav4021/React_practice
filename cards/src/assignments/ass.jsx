import { useState } from "react"

function Ass(){
let [name, setName] = useState("");
let [fullname,setFullname] = useState()

let change=(event)=>{
    setName(event.target.value)
}

let submit=()=>{
    setFullname(name)
}


return(
    <>

    <h1>{fullname}</h1>
    <input type="text" placeholder="Enter your name" onChange={change} value={name} />
    <button onClick={submit}>Click</button>

    </>
)
}

export default Ass