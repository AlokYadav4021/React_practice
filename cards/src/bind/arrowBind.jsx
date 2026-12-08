import { Component } from "react";

class ArrowComp extends Component{
    constructor(props){
        super(props);
        {
            this.state ={
                fname:"CJ"
            }
        }
    }

    Change=()=>{
        this.setState({
            fname:"AY"
        })
    }

    render(){
        return (
          <div>
            <h1>Hello {this.state.fname}</h1>

            <button onClick={this.Change}>Click</button>
          </div>
        );
    }
}

export default ArrowComp