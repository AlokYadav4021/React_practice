import logo from "/public/download.webp";
import "./Cards.css"
function Cards() {
  let arr = [
    {
      id:1,
      img:logo ,
      Tag: "Technology",
      Title: "Future of Technology",
      Description:
        "Discover the latest innovations changing the digital world.",
      Button: "Explore More",
    },
  ];
  return (
    <>
      <div className="cardsParent">
        {arr.map((val) => {
          return (
            <div className="Cards" key={val.id}>
              <img src={val.img} alt="" />
              <h5>{val.Tag}</h5>
              <h6>{val.Title}</h6>
              <p>{val.Description}</p>
              <button className="Btn">{val.Button}</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Cards;
