import "./navbar.css"
function Navbar() {
  //   let navHel = ["Home", "About", "Contact", "Login"];

  let navHel = [
    { tel: "Home", link: "./home.html" },
    {tel:"About", link:"./About.html"},
    {tel:"Contact", link:"./Contact.jsx"},
    {tel:"Login" , link:"./Login.jsx" }

];

  return (
    <>
      <div className="nav">
        <div className="left">
          <h4>Logo</h4>
        </div>

        <div className="right">
          <ul>
            {navHel.map((val, index) => {
              return (
                <li key={index}>
                  <a href={val.link}>{val.tel}</a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
export default Navbar;
