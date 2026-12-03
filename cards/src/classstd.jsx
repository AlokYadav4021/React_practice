import { Component } from "react";
class ClassStd extends Component{

    constructor(props){
        super(props)
      this.state={

          count:0
      }
    }

    increment()
    {
        this.setState
        (
            {
                count: this.state.count+1
            }
        )
    }

    Decriment(){
        this.setState(
            {
                count:this.state.count-1
            }
        )
    }
    
    render(){
        return(
        <>
        <h1>count is {this.state.count}</h1>
        <button onClick={()=>{this.increment()}}>increment</button>

        <button onClick={()=>{ this.Decriment()}}>Decrement</button>
        </>
    )}
    
}

export default ClassStd