function Calc(props){
    return(
        <>
        <h3> Addition of {props.a} and {props.b} = {props.a + props.b}</h3>
        <h3> Subtraction of {props.a} and {props.b} = {props.a - props.b}</h3>
        <h3> Multiplication of {props.a} and {props.b} = {props.a * props.b}</h3>
        <h3> Divison of {props.a} and {props.b} = {props.a / props.b}</h3>
        </>
    )
}

export default Calc 