import { useState } from "react"

function Flname(){
    
    let [name,setName]= useState("")
    let [fname,setFname] = useState() 
    let [lname, setLname] = useState("")
    let [lfname, setlFname] = useState(); 



    let cname=(event)=>{
        setName(event.target.value)
    }

    let lcname=(ll)=>{
        setLname(ll.target.value)
    }

    let submit =()=>{
        setFname(name)
        setlFname(lname)
    }


    return(
        <div>
            <h1>Hello {fname} {lfname}</h1>
            <input type="text" placeholder="Enter your name" onChange={cname} value={name}/>
            <input type="text" placeholder="
            Enter yout last name" onChange={lcname} value={lname}/>
            <button onClick={submit}> Submit</button>
        </div>
    )
}

export default Flname