import "./hero.css";
function Hero() {
  let cCont = [
    {
      id: 1,

      img:"public/b1.jfif",
      title: "Web Development",
      Descrepction:
        "Build modern, responsive, and user-friendly websites using the latest web technologies.",
    },
    {
      id: 2,

      img: "public/b2.jfif",
      title: "Graphic Design",
      Descrepction:
        "Transform creative ideas into stunning visuals that communicate your brand's message.",
    },
    {
      id: 3,

      img: "public/b3.jfif",
      title: "UI/UX Design",
      Descrepction:
        "Create meaningful digital experiences with intuitive layouts and seamless navigation.",
    },
    {
      id: 4,

      img: "public/b4.jfif",
      title: "Digital Marketing",
      Descrepction:
        "Grow your online presence with smart marketing strategies and targeted campaigns.",
    },
    {
      id: 5,

      img: "public/b5.jfif",
      title: "App Development",
      Descrepction:
        "Develop powerful mobile applications that make everyday tasks easier and faster.",
    },
    {
      id: 6,
      img: "public/b6.jfif",
      title: "SEO Optimization",
      Descrepction:
        "Improve search engine visibility, attract organic traffic, and reach the right audience.",
    },
  ];

  return (
    <>
      <div className="cont">
        {cCont.map((val) => {
          return (
            <div className="caard" key={val.id}>
              <img src={val.img} alt="" />
              <h4>{val.title}</h4>
              <p>{val.Descrepction}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Hero;
