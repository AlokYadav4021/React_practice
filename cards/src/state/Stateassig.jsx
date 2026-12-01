import "./Stateassig.css"
function Stateasssig(props) {
  let id = 1;
  return (
    <>
      <h1 className="hed">Anime Series That You should Watch {id}</h1>
      <div className="cards">
        <img src={props.img} alt="" />
        <h5>{props.name}</h5>
        <p>Rank: {props.id}</p>
        <p>About:- {props.desc}</p>
        <button>
          <a href={props.link}>Watch Link </a>
        </button>
      </div>
    </>
  );
}

export default Stateasssig;
