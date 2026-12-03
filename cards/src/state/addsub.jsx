import { Component } from "react";
import './addsub.css'

class Addsub extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  increment() {
    this.setState({
      count: this.state.count + 1,
    });
  }
  decrement() {
    this.setState({
      count: this.state.count - 1,
    });
  }

  //   reset() {
  //     this.setState({
  //       count:0,
  //     });
  //   }

  reset = () => {
    this.setState({
      count: 0,
    });
  };

  render() {
    return (
      <>
        <h4>count is {this.state.count}</h4>
        <div className="btn">
          <button
            onClick={() => {
              this.increment();
            }}
          >
            increment
          </button>

          <button
            onClick={() => {
              this.decrement();
            }}
          >
            Decrement
          </button>

          {/* <button
            onClick={() => {
              this.state.count = 0;
            }}
          >
            Reset
          </button> */}

          <button onClick={this.reset}>Reset</button>
        </div>
      </>
    );
  }
}
export default Addsub;
