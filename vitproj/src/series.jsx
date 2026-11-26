import "./series.css";
import logo from "/public/frm.webp";
function Series() {
  let obj = [
    {
      id: 121,
      fname: "From",
      poster: logo,
      link: "https://www.imdb.com/title/tt9813792/",
    },
  ];
  return (
    <>
      <div>
        {obj.map((user) => {
          return (
            <div key={user.id}>
                <p>Series Id = {user.id}</p>
              <p >Name of the Show is :-{user.fname}</p>
              <p className="pone">Poster of the Show</p>
              <img src={user.poster} alt="" />
              <br />
             <p>Show Link</p> <a href={user.link}>click</a>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Series;
