import { Component } from "react";

class CallArrow extends Component{
    constructor(props){
        super(props);
        this.state = {
            fname:"CJVerse"
        }
    }

    Change(){
       this.setState({
        fname:"AYVerse"
       })
    }



    render(){
        return(
            <div>
                <h1>{this.state.fname}</h1>
                <button onClick={()=> {this.Change()}}>Click</button>
            </div>
        )
    }
}

export default CallArrow