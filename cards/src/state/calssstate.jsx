import { Component } from "react";
class ClassStat extends Component {
  constructor() {
    super();

    this.state = {
      id: 1,
      fname: "Alok",
      lname: "Yadav",
    };
  }
  render(){
    return (
      <>
        <h6>Hello id is {this.state.id}</h6>
        <p>My Name is {this.state.fname} {this.state.lname}</p>
      </>
    );
  }
}

export default ClassStat;