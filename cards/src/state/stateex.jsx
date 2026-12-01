function StateEx(props) {
    let id = 1; 
  return (
    <>
      <h1>Hello Brother{id}</h1>
      <h2>Brother is is {props.id}</h2>
      <h2>brother Name {props.name}</h2>
      <img src={props.img} alt="image" />
      <a href={props.link}></a>
    </>
  );
}

export default StateEx;
