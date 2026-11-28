import "./Ccard.css"

function Ccards() {
  let crd = [
    {
      id: 1,
      Img: "public/download.webp",
      Tag: "Technology",
      Title: "Future of Technology",
      Description:
        "Discover the latest innovations changing the digital world.",
      Button: "Explore More",
    },
    {
      id: 2,
      Img: "public/a3.webp",
      Tag: "Travel",
      Title: "Explore the World",
      Description: "Find beautiful destinations and plan your next adventure",
      Button: "Discover Now",
    },
    {
      id: 3,
      Img: "public/a2.webp",
      Tag: "Lifestyle",
      Title: "Live Your Best Life",
      Description: "Explore simple ways to improve your daily lifestyle.",
      Button: "Read More",
    },
    {
      id: 4,
      Img: "public/a1.webp",
      Tag: "Gaming",
      Title: "Level Up Your Game",
      Description: "EExplore exciting games, gaming tips, and latest updates.",
      Button: "Play Now",
    },
    {
      id: 5,
      Img: "public/a4.webp",
      Tag: "Photography",
      Title: "Capture Every Moment",
      Description: "Discover amazing photography and creative inspiration.",
      Button: "View Gallery",
    },

    {
      id: 6,
      Img: "public/a5.webp",
      Tag: "Education",
      Title: "Learn Something New",
      Description: "Expand your knowledge with useful learning resources.",
      Button: "Start Learning",
    },

    {
      id: 7,
      Img: "public/a6.webp",
      Tag: "Food",
      Title: "Taste the Difference",
      Description: "Discover delicious recipes and amazing food experiences.",
      Button: "View Recipes",
    },
    {
      id: 8,
      Img: "public/a7.webp",
      Tag: "Fitness",
      Title: "Build a Stronger You",
      Description: "Stay active and achieve your fitness goals.",
      Button: "Get Started",
    },
  ];

  return (
    <>
      <div className="cardsParent" >
        {crd.map((val) => {
          return (
            <div className="Cards" key={val.id}>
              <img src={val.Img} alt="" />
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
export default Ccards;
