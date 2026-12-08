import { Component } from "react";

class BindMethods extends Component{
    constructor(props){
        super(props);
        {
            this.state = {
                mess : "Hello Broter"
            }
        }
    }

    Change(){
        this.setState({
            mess:"Good Bye"
        })
    }


    render(){
        return(
            <div>
                <h1>{this.state.mess}</h1>
                <button onClick={this.Change.bind(this)}>Click</button>
            </div>
        )
    }
}

export default BindMethods